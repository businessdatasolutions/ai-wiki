import type { SimulationLinkDatum, SimulationNodeDatum } from "d3"
import type { ContentDetails } from "../../plugins/emitters/contentIndex"
import { FullSlug, SimpleSlug, simplifySlug } from "../../util/path"

// Local addition to vendored Quartz: decides which nodes and links the graph shows.
// Kept free of d3 and pixi at runtime so it can be tested without a browser.

export type NodeData = {
  id: SimpleSlug
  text: string
  tags: string[]
  degree: number
} & SimulationNodeDatum

export type LinkData = {
  source: NodeData
  target: NodeData
} & SimulationLinkDatum<NodeData>

export type GraphSource = Map<SimpleSlug, Pick<ContentDetails, "title" | "links" | "tags">>

export type GraphOptions = {
  /** Hops from the current page; negative means the whole site. */
  depth: number
  showTags: boolean
  removeTags: string[]
  removeSlugs?: string[]
  maxNodes?: number
}

export function buildGraphData(
  source: GraphSource,
  slug: SimpleSlug,
  { depth, showTags, removeTags, removeSlugs = [], maxNodes = Infinity }: GraphOptions,
): { nodes: NodeData[]; links: LinkData[] } {
  const wholeSite = depth < 0
  const removed = new Set(removeSlugs.map((s) => simplifySlug(s as FullSlug)))
  // a page's own neighbourhood always contains that page
  if (!wholeSite) removed.delete(slug)

  // undirected and deduplicated: A→B and B→A draw the same line
  const neighbours = new Map<SimpleSlug, Set<SimpleSlug>>()
  const neighboursOf = (id: SimpleSlug) => {
    let set = neighbours.get(id)
    if (!set) neighbours.set(id, (set = new Set()))
    return set
  }
  const connect = (a: SimpleSlug, b: SimpleSlug) => {
    if (a === b) return
    neighboursOf(a).add(b)
    neighboursOf(b).add(a)
  }

  for (const [id, details] of source) {
    if (removed.has(id)) continue
    neighboursOf(id)
    for (const dest of details.links ?? []) {
      if (source.has(dest) && !removed.has(dest)) connect(id, dest)
    }
    if (!showTags) continue
    for (const tag of details.tags ?? []) {
      if (!removeTags.includes(tag)) connect(id, simplifySlug(("tags/" + tag) as FullSlug))
    }
  }

  let selected: Set<SimpleSlug>
  if (wholeSite) {
    selected = new Set(neighbours.keys())
  } else {
    selected = new Set([slug])
    let frontier = [slug]
    for (let hop = 0; hop < depth; hop++) {
      const next: SimpleSlug[] = []
      for (const id of frontier) {
        for (const other of neighbours.get(id) ?? []) {
          if (selected.has(other)) continue
          selected.add(other)
          next.push(other)
        }
      }
      frontier = next
    }
  }

  if (selected.size > maxNodes) {
    const linkCount = (id: SimpleSlug) => (id === slug ? Infinity : neighbours.get(id)!.size)
    selected = new Set([...selected].sort((a, b) => linkCount(b) - linkCount(a)).slice(0, maxNodes))
  }

  const nodes = new Map<SimpleSlug, NodeData>()
  for (const id of selected) {
    const details = source.get(id)
    const text = id.startsWith("tags/") ? "#" + id.substring(5) : (details?.title ?? id)
    nodes.set(id, { id, text, tags: details?.tags ?? [], degree: 0 })
  }

  const links: LinkData[] = []
  for (const [id, node] of nodes) {
    for (const otherId of neighbours.get(id) ?? []) {
      const other = nodes.get(otherId)
      // each pair is stored on both sides; take it from one of them
      if (!other || id > otherId) continue
      links.push({ source: node, target: other })
      node.degree++
      other.degree++
    }
  }

  return { nodes: [...nodes.values()], links }
}
