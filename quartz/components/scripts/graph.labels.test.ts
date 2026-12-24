import test, { describe } from "node:test"
import assert from "node:assert"
import { labelBox, pickLabels, shortenTitle } from "./graph.labels"

describe("shortenTitle", () => {
  test("leaves short titles alone", () => {
    assert.strictEqual(shortenTitle("agent-harness", 32), "agent-harness")
  })

  test("cuts long titles at a word boundary", () => {
    const short = shortenTitle("Navigating the Jagged Technological Frontier: Field Evidence", 32)
    assert.strictEqual(short, "Navigating the Jagged…")
  })

  test("cuts inside a word when there is no usable boundary", () => {
    assert.strictEqual(shortenTitle("a".repeat(50), 10), "a".repeat(9) + "…")
  })
})

describe("pickLabels", () => {
  const view = { width: 1000, height: 500 }
  const item = (id: string, x: number, y: number) => ({
    id,
    x,
    y,
    box: labelBox("some title", x, y, 10),
  })
  const picked = (items: ReturnType<typeof item>[], max = 60, taken = [] as any[]) =>
    pickLabels(items, view, max, taken).map((i) => i.id)

  test("the first of two overlapping labels wins", () => {
    assert.deepStrictEqual(picked([item("a", 100, 100), item("b", 110, 102)]), ["a"])
    assert.deepStrictEqual(picked([item("b", 110, 102), item("a", 100, 100)]), ["b"])
  })

  test("labels that do not touch are all shown", () => {
    assert.deepStrictEqual(
      picked([item("a", 100, 100), item("b", 400, 100), item("c", 100, 300)]),
      ["a", "b", "c"],
    )
  })

  test("a hidden label does not block others", () => {
    const items = [item("a", 100, 100), item("b", 140, 100), item("c", 180, 100)]
    assert.deepStrictEqual(picked(items), ["a", "c"])
  })

  test("skips nodes outside the view, honours the maximum and reserved space", () => {
    assert.deepStrictEqual(picked([item("a", -5, 100), item("b", 400, 501)]), [])
    assert.deepStrictEqual(picked([item("a", 100, 100), item("b", 400, 100)], 1), ["a"])
    assert.deepStrictEqual(picked([item("a", 100, 100)], 60, [labelBox("x", 100, 100, 10)]), [])
  })
})
