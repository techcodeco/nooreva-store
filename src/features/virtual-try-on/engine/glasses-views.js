/**
 * Default optical calibration from the accepted face-ar-iris-fit-v1.7.0 demo.
 * Product variants provide their own three image URLs. Only the selected
 * variant is passed to the renderer, so other colors are not downloaded.
 */
export const DEFAULT_VIEW_CALIBRATION = Object.freeze({
  front: Object.freeze({ lensCentreSpan: 0.4001429, lensCentreX: 0.5001429, lensCentreY: 0.4843333 }),
  left: Object.freeze({ lensCentreSpan: 0.4005, lensCentreX: 0.4951786, lensCentreY: 0.4845 }),
  right: Object.freeze({ lensCentreSpan: 0.4005, lensCentreX: 0.5041071, lensCentreY: 0.4845 }),
});

export function createGlassesViews(assets, calibration = {}) {
  return Object.freeze({
    front: Object.freeze({ url: assets.front, ...(DEFAULT_VIEW_CALIBRATION.front), ...(calibration.front || {}) }),
    left: Object.freeze({ url: assets.left, ...(DEFAULT_VIEW_CALIBRATION.left), ...(calibration.left || {}) }),
    right: Object.freeze({ url: assets.right, ...(DEFAULT_VIEW_CALIBRATION.right), ...(calibration.right || {}) }),
  });
}

export const FRONT_YAW_LIMIT_DEGREES = 3;

export function selectGlassesView(yawDegrees) {
  if (!Number.isFinite(yawDegrees)) return 'front';
  const boundaryTolerance = 0.001;
  if (yawDegrees > FRONT_YAW_LIMIT_DEGREES + boundaryTolerance) return 'right';
  if (yawDegrees < -FRONT_YAW_LIMIT_DEGREES - boundaryTolerance) return 'left';
  return 'front';
}
