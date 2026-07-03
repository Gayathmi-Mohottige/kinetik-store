/**
 * Real Pexels photography (free license, no attribution required).
 * Swap for on-brand photography/videography before launch.
 */
export function pexels(id: number, w = 900, h = 1125): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;
}
