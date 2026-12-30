// Equally spaced Bézier control points make horizontal progress linear.
export const route = 'M0 208 C240 208 480 82 720 82';
export function position(t: number) {
  return { x: 720 * t, y: 208 - 126 * t * t * (3 - 2 * t) };
}
