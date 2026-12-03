import * as THREE from 'three';
import { DEFAULT_VIEW_CALIBRATION, selectGlassesView } from './glasses-views.js';
import { estimateHeadYawDegrees } from './head-pose.js';

const IRIS_LANDMARK_COUNT = 478;

export function supportsWebGL2() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function toWorld(landmarks, index, width, height, cameraDistance) {
  const offset = index * 3;
  const z = -landmarks[offset + 2] * width;
  const perspectiveScale = (cameraDistance - z) / cameraDistance;
  return new THREE.Vector3(
    (landmarks[offset] - 0.5) * width * perspectiveScale,
    (0.5 - landmarks[offset + 1]) * height * perspectiveScale,
    z,
  );
}

function average(points) {
  const value = new THREE.Vector3();
  for (const point of points) value.add(point);
  return value.multiplyScalar(1 / points.length);
}

function contourEyeCenter(landmarks, indices, width, height, cameraDistance) {
  return average(indices.map((index) =>
    toWorld(landmarks, index, width, height, cameraDistance)));
}

function getFaceBasis(landmarks, width, height, cameraDistance) {
  const pointCount = Math.floor(landmarks.length / 3);
  let imageLeftEye;
  let imageRightEye;

  // Face Landmarker returns 478 points with iris refinement. Use both iris
  // centres (468/473), not an average of eyelid contour points. Sort by their
  // actual image X coordinates instead of assuming left/right index naming;
  // this avoids a mirrored-camera convention swapping the frame orientation.
  if (pointCount >= IRIS_LANDMARK_COUNT) {
    const irisA = toWorld(landmarks, 468, width, height, cameraDistance);
    const irisB = toWorld(landmarks, 473, width, height, cameraDistance);
    [imageLeftEye, imageRightEye] = irisA.x <= irisB.x
      ? [irisA, irisB]
      : [irisB, irisA];
  } else {
    // Graceful fallback for a 468-point model without iris landmarks.
    const eyeA = contourEyeCenter(
      landmarks, [33, 133, 160, 158, 144, 153], width, height, cameraDistance);
    const eyeB = contourEyeCenter(
      landmarks, [263, 362, 387, 385, 373, 380], width, height, cameraDistance);
    [imageLeftEye, imageRightEye] = eyeA.x <= eyeB.x
      ? [eyeA, eyeB]
      : [eyeB, eyeA];
  }

  // imageLeftEye and imageRightEye are ordered by their current screen X,
  // so the local frame's +X axis consistently points from image-left to right.
  const axisX = imageRightEye.clone().sub(imageLeftEye);
  const eyeSpan = axisX.length();
  if (!Number.isFinite(eyeSpan) || eyeSpan < 2) return null;
  axisX.normalize();

  // Use forehead-to-chin direction for head pitch/roll, then orthogonalize it
  // against the eye line. This makes the frame follow the head's 3D rotation.
  const forehead = toWorld(landmarks, 10, width, height, cameraDistance);
  const chin = toWorld(landmarks, 152, width, height, cameraDistance);
  const axisY = forehead.sub(chin);
  axisY.addScaledVector(axisX, -axisY.dot(axisX));
  if (axisY.lengthSq() < 1e-8) return null;
  axisY.normalize();
  if (axisY.y < 0) axisY.negate();

  const normal = axisX.clone().cross(axisY).normalize();
  if (!Number.isFinite(normal.z) || normal.lengthSq() < 1e-8) return null;

  const eyeCenter = imageLeftEye.clone().add(imageRightEye).multiplyScalar(0.5);
  return { axisX, axisY, normal, eyeCenter, eyeSpan };
}

export class GlassesScene {
  constructor({ video, canvas, settings, views }) {
    this.video = video;
    this.canvas = canvas;
    this.settings = settings;
    this.views = views;
    this.scene = new THREE.Scene();
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
      depth: true,
      stencil: false,
      preserveDrawingBuffer: false,
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.camera = null;
    this.width = 0;
    this.height = 0;
    this.cameraDistance = 0;
    this.lastLandmarks = null;
    this.productReady = false;
    this.photoMesh = null;
    this.viewAssets = new Map();
    this.activeView = 'front';

    this.glassesRoot = new THREE.Group();
    this.glassesRoot.visible = false;
    this.scene.add(this.glassesRoot);

    this.loadProductPhoto();
    this.resize(video.videoWidth, video.videoHeight);
  }

  async loadProductPhoto() {
    const loader = new THREE.TextureLoader();
    try {
      const loadedViews = await Promise.all(Object.entries(this.views).map(
        async ([name, calibration]) => {
          const texture = await loader.loadAsync(calibration.url);
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.generateMipmaps = true;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

          const image = texture.image;
          const aspect = image.height / image.width;
          const geometry = new THREE.PlaneGeometry(1, aspect, 1, 1);
          // Each view has a slightly different transparent crop and lens-centre
          // midpoint. Move its geometry origin to that view's optical midpoint.
          geometry.translate(
            -(calibration.lensCentreX - 0.5),
            -(0.5 - calibration.lensCentreY) * aspect,
            0,
          );
          return [name, { texture, geometry, calibration }];
        },
      ));

      this.viewAssets = new Map(loadedViews);
      const front = this.viewAssets.get('front');
      const material = new THREE.MeshBasicMaterial({
        map: front.texture,
        transparent: true,
        alphaTest: 0.015,
        depthTest: false,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });

      this.photoMesh = new THREE.Mesh(front.geometry, material);
      this.photoMesh.name = 'OriginalProductPixels_SelectedMultiView';
      this.photoMesh.renderOrder = 100;
      this.glassesRoot.add(this.photoMesh);
      this.productReady = true;
      this.activeView = 'front';
      console.info('[FaceAR] All three calibrated product views loaded.');
      if (this.lastLandmarks) this.update(this.lastLandmarks, this.lastYawDegrees);
    } catch (error) {
      console.error('[FaceAR] Could not load all glasses view photos:', error);
    }
  }

  resize(width, height) {
    if (!width || !height) return;
    this.width = width;
    this.height = height;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';

    const fov = 50;
    this.cameraDistance = (height * 0.5) /
      Math.tan(THREE.MathUtils.degToRad(fov * 0.5));
    this.camera = new THREE.PerspectiveCamera(
      fov, width / height, 0.1, 4000);
    this.camera.position.set(0, 0, this.cameraDistance);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateProjectionMatrix();
    this.render();
  }

  /**
   * Update the virtual frame using the latest face landmarks.
   * @param {Float32Array | null} landmarks
   * @param {number | null} [yawDegrees]
   * @returns {void}
   */
  update(landmarks, yawDegrees = null) {
    this.lastLandmarks = landmarks ? new Float32Array(landmarks) : null;
    this.lastYawDegrees = Number.isFinite(yawDegrees) ? yawDegrees : null;
    if (!landmarks || landmarks.length < 468 * 3 || !this.width || !this.height) {
      this.glassesRoot.visible = false;
      this.render();
      return;
    }

    const basis = getFaceBasis(
      landmarks, this.width, this.height, this.cameraDistance);
    if (!basis) return;

    if (!this.productReady) {
      this.render();
      return;
    }

    const measuredYaw = Number.isFinite(yawDegrees)
      ? yawDegrees
      : estimateHeadYawDegrees(landmarks, this.width, this.height);
    const selectedView = selectGlassesView(measuredYaw ?? 0);
    const selectedAsset = this.viewAssets.get(selectedView);
    if (selectedAsset && selectedView !== this.activeView) {
      this.photoMesh.geometry = selectedAsset.geometry;
      this.photoMesh.material.map = selectedAsset.texture;
      this.photoMesh.material.needsUpdate = true;
      this.activeView = selectedView;
    }

    const fitScale = Number(this.settings.fitScale.value);
    const verticalOffset = Number(this.settings.verticalOffset?.value || 0);
    const bridgeDepth = Number(this.settings.bridgeDepth?.value || 9);

    const pose = new THREE.Matrix4().makeBasis(
      basis.axisX, basis.axisY, basis.normal);
    this.glassesRoot.quaternion.setFromRotationMatrix(pose);
    this.glassesRoot.position.copy(basis.eyeCenter)
      .addScaledVector(basis.axisY, verticalOffset)
      .addScaledVector(basis.normal, bridgeDepth);

    // Scale from the selected photo's own calibrated lens-centre distance so
    // every view keeps both optical centres fixed on the user's iris centres.
    const calibration = selectedAsset?.calibration || DEFAULT_VIEW_CALIBRATION.front;
    const targetWidth = (basis.eyeSpan / calibration.lensCentreSpan) * fitScale;
    this.glassesRoot.scale.setScalar(targetWidth);
    this.glassesRoot.visible = true;
    this.render();
  }

  render() {
    if (this.camera) this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.scene.traverse((object) => {
      if (object.geometry && object !== this.photoMesh) object.geometry.dispose();
      if (object.material) {
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
        else object.material.dispose();
      }
    });
    for (const asset of this.viewAssets.values()) {
      asset.texture.dispose();
      asset.geometry.dispose();
    }
    this.viewAssets.clear();
    this.renderer.dispose();
  }
}
