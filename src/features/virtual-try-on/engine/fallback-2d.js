import { selectGlassesView } from './glasses-views.js';
import { estimateHeadYawDegrees } from './head-pose.js';

export class Fallback2D {
  constructor(canvas, video, settings, views) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.video = video;
    this.settings = settings;
    this.views = views;
    this.productImages = new Map();
    this.productLoaded = false;
    this.activeView = 'front';
    this.loadProductViews();
  }

  async loadProductViews() {
    try {
      const loaded = await Promise.all(Object.entries(this.views).map(
        ([name, calibration]) => new Promise((resolve, reject) => {
          const image = new Image();
          image.onload = () => resolve([name, { image, calibration }]);
          image.onerror = () => reject(new Error(`Could not load ${calibration.url}`));
          image.src = calibration.url;
        }),
      ));
      this.productImages = new Map(loaded);
      this.productLoaded = true;
      console.info('[FaceAR] All three calibrated product views loaded (Canvas 2D).');
    } catch (error) {
      console.error('[FaceAR] Could not load all glasses view photos:', error);
    }
  }

  resize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
  }

  /**
   * Update the virtual frame using the latest face landmarks.
   * @param {Float32Array | null} landmarks
   * @param {number | null} [yawDegrees]
   * @returns {void}
   */
  update(landmarks, yawDegrees = null) {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!landmarks || !this.productLoaded) return;

    const count = Math.floor(landmarks.length / 3);
    const point = (index) => ({
      x: landmarks[index * 3] * canvas.width,
      y: landmarks[index * 3 + 1] * canvas.height,
    });

    let eyeA;
    let eyeB;
    if (count >= 478) {
      // Iris centres. Sort by camera-image X so mirroring cannot swap them.
      const irisA = point(468);
      const irisB = point(473);
      [eyeA, eyeB] = irisA.x <= irisB.x ? [irisA, irisB] : [irisB, irisA];
    } else {
      const mean = (ids) => {
        const value = { x: 0, y: 0 };
        for (const id of ids) {
          const p = point(id);
          value.x += p.x;
          value.y += p.y;
        }
        value.x /= ids.length;
        value.y /= ids.length;
        return value;
      };
      const eye1 = mean([33, 133, 160, 158, 144, 153]);
      const eye2 = mean([263, 362, 387, 385, 373, 380]);
      [eyeA, eyeB] = eye1.x <= eye2.x ? [eye1, eye2] : [eye2, eye1];
    }

    const dx = eyeB.x - eyeA.x;
    const dy = eyeB.y - eyeA.y;
    const eyeSpan = Math.hypot(dx, dy);
    if (!Number.isFinite(eyeSpan) || eyeSpan < 2) return;

    const measuredYaw = Number.isFinite(yawDegrees)
      ? yawDegrees
      : estimateHeadYawDegrees(landmarks, canvas.width, canvas.height);
    const selectedView = selectGlassesView(measuredYaw ?? 0);
    const selected = this.productImages.get(selectedView);
    if (!selected) return;
    this.activeView = selectedView;

    const { image, calibration } = selected;
    const centerX = (eyeA.x + eyeB.x) * 0.5;
    const centerY = (eyeA.y + eyeB.y) * 0.5;
    const angle = Math.atan2(dy, dx);
    const fitScale = Number(this.settings.fitScale.value);
    const verticalOffset = Number(this.settings.verticalOffset?.value || 0);
    const width = (eyeSpan / calibration.lensCentreSpan) * fitScale;
    const height = width * image.height / image.width;

    ctx.save();
    ctx.translate(centerX, centerY + verticalOffset);
    ctx.rotate(angle);
    // Anchor the calibrated optical midpoint, not the transparent image crop.
    ctx.translate(0, (0.5 - calibration.lensCentreY) * height);
    ctx.drawImage(image, -width * 0.5, -height * 0.5, width, height);
    ctx.restore();
  }

  render() {}

  dispose() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (const { image } of this.productImages.values()) image.src = '';
    this.productImages.clear();
  }
}
