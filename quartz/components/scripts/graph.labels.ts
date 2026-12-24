// Local addition to vendored Quartz: decides which node labels fit on the screen.
// Free of d3 and pixi, so it can be tested without a browser.

export type Box = { left: number; right: number; top: number; bottom: number }

export const LABEL_ANCHOR = { x: 0.5, y: 1.2 }
const LINE_HEIGHT = 1.25
// average character width relative to the font size, slightly on the wide side
const CHAR_WIDTH = 0.5

export function shortenTitle(title: string, maxChars: number): string {
  if (title.length <= maxChars) return title
  const cut = title.slice(0, maxChars - 1)
  const boundary = cut.lastIndexOf(" ")
  // a boundary very early in the title would throw away too much
  const kept = boundary > maxChars / 2 ? cut.slice(0, boundary) : cut
  return kept.replace(/[\s:;,.\-–—|]+$/, "") + "…"
}

// Estimated, because measuring needs the text to be created first.
export function labelBox(text: string, x: number, y: number, fontSize: number): Box {
  const width = text.length * CHAR_WIDTH * fontSize
  const height = LINE_HEIGHT * fontSize
  const left = x - width * LABEL_ANCHOR.x
  const top = y - height * LABEL_ANCHOR.y
  return { left, right: left + width, top, bottom: top + height }
}

const overlaps = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

/** Takes candidates in order of importance; one that overlaps an earlier choice is left out. */
export function pickLabels<T extends { x: number; y: number; box: Box }>(
  candidates: T[],
  view: { width: number; height: number },
  max: number,
  taken: Box[] = [],
): T[] {
  const occupied = [...taken]
  const picked: T[] = []
  for (const candidate of candidates) {
    if (picked.length >= max) break
    const { x, y, box } = candidate
    if (x < 0 || x > view.width || y < 0 || y > view.height) continue
    if (occupied.some((other) => overlaps(box, other))) continue
    occupied.push(box)
    picked.push(candidate)
  }
  return picked
}
