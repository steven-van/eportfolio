// A title line is drawn while its title climbs between these two heights, as shares of the viewport.
// END is lower than where a pinned scene holds its title, so the line is whole by then.
const START = 0.92
const END = 0.3

// Progress (0 to 1) of the line of a title `top` px below the top of the viewport, when the page has
// `leftToScroll` px left. The last title may never climb up to END: its line then ends with the page.
export function lineProgress(top: number, viewportHeight: number, leftToScroll: number) {
  // the page height is rounded, the scroll position is not: at the bottom, up to 1px can remain
  const left = leftToScroll < 1 ? 0 : leftToScroll
  const start = viewportHeight * START
  const end = Math.max(viewportHeight * END, top - left)
  if (end >= start) return 1
  return Math.min(1, Math.max(0, (start - top) / (start - end)))
}
