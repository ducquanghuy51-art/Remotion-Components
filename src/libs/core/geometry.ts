export interface Point2D {
  x: number;
  y: number;
}

/**
 * Map a scalar value from a mathematical domain [min, max]
 * to a target SVG pixel range [outMin, outMax].
 */
export const mapDomainToSvg = (
  value: number,
  domain: [number, number],
  range: [number, number]
): number => {
  const [dMin, dMax] = domain;
  const [rMin, rMax] = range;
  const span = dMax - dMin;
  if (span === 0) {
    return rMin;
  }
  const ratio = (value - dMin) / span;
  return rMin + ratio * (rMax - rMin);
};

/**
 * Compute deterministic Euclidean length of a polyline in SVG pixel space.
 */
export const computePolylineLength = (points: readonly Point2D[]): number => {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
};
