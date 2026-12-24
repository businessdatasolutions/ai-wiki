import test, { describe } from "node:test"
import assert from "node:assert"
import { buildGraphData, GraphOptions, GraphSource } from "./graph.data"

const src = (entries: Record<string, { links?: string[]; tags?: string[] }>) =>
  new Map(
    Object.entries(entries).map(([k, v]) => [
      k,
      { title: k.toUpperCase(), links: v.links ?? [], tags: v.tags ?? [] },
    ]),
  ) as unknown as GraphSource

const opts = (o: Partial<GraphOptions> = {}): GraphOptions => ({
  depth: -1,
  showTags: false,
  removeTags: [],
  removeSlugs: [],
  ...o,
})
const build = (s: GraphSource, slug: string, o: Partial<GraphOptions> = {}) =>
  buildGraphData(s, slug as any, opts(o))
const ids = (g: ReturnType<typeof buildGraphData>) => g.nodes.map((n) => n.id as string).sort()

describe("buildGraphData", () => {
  const wiki = src({
    "/": { links: ["a", "b", "c"] },
    log: { links: ["a", "b"] },
    a: { links: ["b", "b", "a", "missing"], tags: ["x", "y"] },
    b: { links: ["a", "c"], tags: ["x"] },
    c: {},
    d: {},
  })

  test("leaves tags out unless asked for", () => {
    assert.deepStrictEqual(ids(build(wiki, "a")), ["/", "a", "b", "c", "d", "log"])
    const withTags = ids(build(wiki, "a", { showTags: true, removeTags: ["y"] }))
    assert.ok(withTags.includes("tags/x"))
    assert.ok(!withTags.includes("tags/y"))
  })

  test("titles pages and prefixes tags with #", () => {
    const g = build(wiki, "a", { showTags: true })
    assert.strictEqual(g.nodes.find((n) => n.id === "a")!.text, "A")
    assert.strictEqual(g.nodes.find((n) => (n.id as string) === "tags/x")!.text, "#x")
  })

  test("removes configured slugs, given in full or simplified form", () => {
    assert.deepStrictEqual(ids(build(wiki, "a", { removeSlugs: ["index", "log"] })), [
      "a",
      "b",
      "c",
      "d",
    ])
  })

  test("the current page survives removal in a neighbourhood, not in the whole graph", () => {
    const removeSlugs = ["index", "log"]
    assert.deepStrictEqual(ids(build(wiki, "/", { removeSlugs, depth: 1 })), ["/", "a", "b", "c"])
    assert.ok(!ids(build(wiki, "/", { removeSlugs })).includes("/"))
  })

  test("drops self-links, dead links and duplicates in either direction", () => {
    const g = build(wiki, "a", { removeSlugs: ["index", "log"] })
    const pairs = g.links.map((l) => [l.source.id, l.target.id].sort().join("|")).sort()
    assert.deepStrictEqual(pairs, ["a|b", "b|c"])
  })

  test("counts the links of each node once", () => {
    const g = build(wiki, "a", { removeSlugs: ["index", "log"] })
    const degree = Object.fromEntries(g.nodes.map((n) => [n.id, n.degree]))
    assert.deepStrictEqual(degree, { a: 1, b: 2, c: 1, d: 0 })
  })

  test("depth 0 is the page alone, depth 1 adds its neighbours in both directions", () => {
    const chain = src({
      a: { links: ["b"] },
      b: { links: ["c"] },
      c: { links: ["d"] },
      d: {},
    })
    assert.deepStrictEqual(ids(build(chain, "b", { depth: 0 })), ["b"])
    assert.deepStrictEqual(ids(build(chain, "b", { depth: 1 })), ["a", "b", "c"])
    assert.deepStrictEqual(ids(build(chain, "a", { depth: 2 })), ["a", "b", "c"])
  })

  test("maxNodes keeps the current page and the best connected others", () => {
    const g = build(wiki, "d", { removeSlugs: ["index", "log"], maxNodes: 2 })
    assert.deepStrictEqual(ids(g), ["b", "d"])
    assert.strictEqual(g.links.length, 0)
  })

  test("a page without an index entry still yields its own node", () => {
    const g = build(wiki, "tags/zzz", { depth: 1 })
    assert.deepStrictEqual(ids(g), ["tags/zzz"])
  })
})
