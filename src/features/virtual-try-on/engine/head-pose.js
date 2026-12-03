/**
 * Estimate horizontal head yaw from the 3D face landmarks emitted by
 * MediaPipe Face Landmarker. Positive yaw means the person turns to their
 * own right in the mirrored selfie preview; negative means their left.
 */
function worldPoint(landmarks, index, width, height, cameraDistance) {
  const offset = index * 3;
  const z = -landmarks[offset + 2] * width;
  const perspectiveScale = (cameraDistance - z) / cameraDistance;
  return {
    x: (landmarks[offset] - 0.5) * width * perspectiveScale,
    y: (0.5 - landmarks[offset + 1]) * height * perspectiveScale,
    z,
  };
}

function average(points) {
  const sum = { x: 0, y: 0, z: 0 };
  for (const point of points) {
    sum.x += point.x;
    sum.y += point.y;
    sum.z += point.z;
  }
  const count = points.length;
  return { x: sum.x / count, y: sum.y / count, z: sum.z / count };
}

function cross(a, b) {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function subtract(a, b) {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function dot(a, b) {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function normalize(value) {
  const length = Math.hypot(value.x, value.y, value.z);
  if (!Number.isFinite(length) || length < 1e-6) return null;
  return { x: value.x / length, y: value.y / length, z: value.z / length };
}

/**
 * @param {Float32Array|number[]} landmarks Packed xyz landmarks from MediaPipe.
 * @param {number} width Video frame width in pixels.
 * @param {number} height Video frame height in pixels.
 * @returns {number|null} Signed yaw angle in degrees, or null if unavailable.
 */
export function estimateHeadYawDegrees(landmarks, width, height) {
  if (!landmarks || landmarks.length < 468 * 3 || !width || !height) return null;

  // Match the camera projection used by the WebGL renderer.
  const cameraDistance = (height * 0.5) / Math.tan((50 * Math.PI / 180) * 0.5);

  // Use eye-corner groups instead of iris centres for pose estimation, so a
  // user's eye-gaze movement does not trigger a glasses-view switch.
  let eyeA = average([33, 133, 160, 144].map((i) =>
    worldPoint(landmarks, i, width, height, cameraDistance)));
  let eyeB = average([263, 362, 387, 373].map((i) =>
    worldPoint(landmarks, i, width, height, cameraDistance)));

  // The camera feed itself is not mirrored. Sort by its real image X so the
  // face normal has a consistent sign before converting to selfie-preview yaw.
  if (eyeA.x > eyeB.x) [eyeA, eyeB] = [eyeB, eyeA];
  const axisX = normalize(subtract(eyeB, eyeA));
  if (!axisX) return null;

  const forehead = worldPoint(landmarks, 10, width, height, cameraDistance);
  const chin = worldPoint(landmarks, 152, width, height, cameraDistance);
  const vertical = subtract(forehead, chin);
  const axisY = normalize({
    x: vertical.x - axisX.x * dot(vertical, axisX),
    y: vertical.y - axisX.y * dot(vertical, axisX),
    z: vertical.z - axisX.z * dot(vertical, axisX),
  });
  if (!axisY) return null;

  const normal = normalize(cross(axisX, axisY));
  if (!normal || normal.z <= 0) return null;

  // CSS mirrors the webcam preview. Negating the camera-space X component
  // makes positive yaw correspond to the user's right as seen in that preview.
  const yaw = Math.atan2(-normal.x, normal.z) * (180 / Math.PI);
  return Number.isFinite(yaw) ? yaw : null;
}
