import type { ContentDetails } from "../../plugins/emitters/contentIndex"
import {
  Simulation,
  forceSimulation,
  forceManyBody,
  forceCenter,
  forceLink,
  forceCollide,
  forceRadial,
  zoomIdentity,
  select,
  drag,
  zoom,
} from "d3"
import { Text, TextStyle, Graphics, Application, Container, Circle } from "pixi.js"
import { Group as TweenGroup, Tween as Tweened } from "@tweenjs/tween.js"
import { registerEscapeHandler, removeAllChildren } from "./util"
import { FullSlug, SimpleSlug, getFullSlug, resolveRelative, simplifySlug } from "../../util/path"
import { D3Config } from "../Graph"
import { LinkData, NodeData, buildGraphData } from "./graph.data"
import { LABEL_ANCHOR, labelBox, pickLabels, shortenTitle } from "./graph.labels"

// Differs from upstream Quartz: draws only when something changed, batches the links,
// creates labels on demand, and can lay out the graph before showing it (animate: false).

type NodeRenderData = {
  simulationData: NodeData
  gfx: Graphics
  shortTitle: string
  label?: Text
}

const LINKS_PER_BATCH = 2000
const MAX_LABELS = 60
const MAX_LABEL_CHARS = 32
// creating a label is slow (~2 ms), so new ones are spread over several frames
const NEW_LABELS_PER_FRAME = 4
const LAYOUT_MS_PER_FRAME = 12
const CLICK_TOLERANCE_PX = 5

const localStorageKey = "graph-visited"
function getVisited(): Set<SimpleSlug> {
  return new Set(JSON.parse(localStorage.getItem(localStorageKey) ?? "[]"))
}

function addToVisited(slug: SimpleSlug) {
  const visited = getVisited()
  visited.add(slug)
  localStorage.setItem(localStorageKey, JSON.stringify([...visited]))
}

const nextFrame = () => new Promise<number>((resolve) => requestAnimationFrame(resolve))

// Runs the simulation to rest in small portions, so the page stays responsive.
async function settle(simulation: Simulation<NodeData, LinkData>, signal: AbortSignal) {
  simulation.stop()
  while (simulation.alpha() >= simulation.alphaMin()) {
    await nextFrame()
    if (signal.aborted) return
    const deadline = performance.now() + LAYOUT_MS_PER_FRAME
    do {
      simulation.tick()
    } while (simulation.alpha() >= simulation.alphaMin() && performance.now() < deadline)
  }
}

async function renderGraph(graph: HTMLElement, fullSlug: FullSlug, signal: AbortSignal) {
  const slug = simplifySlug(fullSlug)
  const visited = getVisited()
  removeAllChildren(graph)

  const config = JSON.parse(graph.dataset["cfg"]!) as D3Config
  const {
    drag: enableDrag,
    zoom: enableZoom,
    scale,
    repelForce,
    centerForce,
    linkDistance,
    fontSize,
    opacityScale,
    focusOnHover,
    enableRadial,
    animate = true,
  } = config

  if (!animate) {
    const loading = document.createElement("p")
    loading.className = "graph-loading"
    loading.textContent = "Laying out graph…"
    graph.appendChild(loading)
  }

  const data: Map<SimpleSlug, ContentDetails> = new Map(
    Object.entries<ContentDetails>(await fetchData).map(([k, v]) => [
      simplifySlug(k as FullSlug),
      v,
    ]),
  )
  if (signal.aborted) return

  const graphData = buildGraphData(data, slug, config)
  const nodeRadius = (d: NodeData) => 2 + Math.sqrt(d.degree)

  const width = graph.offsetWidth
  const height = Math.max(graph.offsetHeight, 250)

  // we virtualize the simulation and use pixi to actually render it
  const simulation: Simulation<NodeData, LinkData> = forceSimulation<NodeData>(graphData.nodes)
    .force("charge", forceManyBody().strength(-100 * repelForce))
    .force("center", forceCenter().strength(centerForce))
    .force("link", forceLink(graphData.links).distance(linkDistance))
    .force("collide", forceCollide<NodeData>(nodeRadius).iterations(3))
  signal.addEventListener("abort", () => simulation.stop())

  const radius = (Math.min(width, height) / 2) * 0.8
  if (enableRadial) simulation.force("radial", forceRadial(radius).strength(0.2))

  if (!animate) {
    await settle(simulation, signal)
    if (signal.aborted) return
  }

  // precompute style prop strings as pixi doesn't support css variables
  const cssVars = [
    "--secondary",
    "--tertiary",
    "--gray",
    "--light",
    "--lightgray",
    "--dark",
    "--darkgray",
    "--bodyFont",
  ] as const
  const computedStyleMap = cssVars.reduce(
    (acc, key) => {
      acc[key] = getComputedStyle(document.documentElement).getPropertyValue(key)
      return acc
    },
    {} as Record<(typeof cssVars)[number], string>,
  )

  // calculate color
  const color = (d: NodeData) => {
    const isCurrent = d.id === slug
    if (isCurrent) {
      return computedStyleMap["--secondary"]
    } else if (visited.has(d.id) || d.id.startsWith("tags/")) {
      return computedStyleMap["--tertiary"]
    } else {
      return computedStyleMap["--gray"]
    }
  }

  const app = new Application()
  await app.init({
    width,
    height,
    antialias: true,
    autoStart: false,
    autoDensity: true,
    backgroundAlpha: 0,
    preference: "webgpu",
    resolution: window.devicePixelRatio,
    eventMode: "static",
  })
  const destroyApp = () => app.destroy({ removeView: true }, { children: true, context: true })
  if (signal.aborted) {
    destroyApp()
    return
  }
  removeAllChildren(graph)
  graph.appendChild(app.canvas)

  const stage = app.stage
  stage.interactive = false

  const labelsContainer = new Container<Text>({
    zIndex: 3,
    isRenderGroup: true,
  })
  const nodesContainer = new Container<Graphics>({
    zIndex: 2,
    isRenderGroup: true,
  })
  const linkContainer = new Container<Graphics>({
    zIndex: 1,
    isRenderGroup: true,
  })
  const activeLinkGfx = new Graphics({ eventMode: "none" })
  const activeLinkContainer = new Container<Graphics>({
    zIndex: 1,
    isRenderGroup: true,
  })
  activeLinkContainer.addChild(activeLinkGfx)
  stage.addChild(linkContainer, activeLinkContainer, nodesContainer, labelsContainer)

  const screenX = (n: NodeData) => n.x! + width / 2
  const screenY = (n: NodeData) => n.y! + height / 2

  const tweens = new TweenGroup()
  let currentTransform = zoomIdentity
  let hoveredNodeId: SimpleSlug | null = null
  let dragStartTime = 0
  let dragging = false

  // --- drawing on demand ---
  let frame = 0
  let positionsChanged = true
  function requestRender() {
    if (frame === 0 && !signal.aborted) frame = requestAnimationFrame(draw)
  }

  function draw(time: number) {
    frame = 0
    if (positionsChanged) {
      positionsChanged = false
      placeNodes()
      drawLinks()
      drawActiveLinks()
    }
    const labelsPending = updateLabels()
    // false: drop finished tweens, so that drawing stops when all fades are done
    tweens.update(time, false)
    app.renderer.render(stage)
    if (labelsPending || tweens.getAll().length > 0) requestRender()
  }

  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame)
    tweens.removeAll()
    destroyApp()
  })

  // --- links: a few large shapes instead of one object per link ---
  const linkBatches: { gfx: Graphics; links: LinkData[] }[] = []
  for (let i = 0; i < graphData.links.length; i += LINKS_PER_BATCH) {
    const gfx = new Graphics({ eventMode: "none" })
    linkContainer.addChild(gfx)
    linkBatches.push({
      gfx,
      links: graphData.links.slice(i, i + LINKS_PER_BATCH),
    })
  }

  function strokeLinks(gfx: Graphics, links: LinkData[], strokeColor: string) {
    gfx.clear()
    if (links.length === 0) return
    for (const { source, target } of links) {
      gfx.moveTo(screenX(source), screenY(source)).lineTo(screenX(target), screenY(target))
    }
    gfx.stroke({ width: 1, color: strokeColor })
  }

  function drawLinks() {
    for (const { gfx, links } of linkBatches) {
      strokeLinks(gfx, links, computedStyleMap["--lightgray"])
    }
  }

  const linksOfNode = new Map<SimpleSlug, LinkData[]>(graphData.nodes.map((n) => [n.id, []]))
  for (const l of graphData.links) {
    linksOfNode.get(l.source.id)!.push(l)
    linksOfNode.get(l.target.id)!.push(l)
  }

  function drawActiveLinks() {
    const active = hoveredNodeId === null ? [] : linksOfNode.get(hoveredNodeId)!
    strokeLinks(activeLinkGfx, active, computedStyleMap["--gray"])
  }

  // --- nodes ---
  const nodeRenderData: NodeRenderData[] = []

  function placeNodes() {
    for (const { simulationData: n, gfx } of nodeRenderData) {
      gfx.position.set(screenX(n), screenY(n))
    }
  }

  function setHovered(id: SimpleSlug | null) {
    hoveredNodeId = id
    if (dragging) return

    const highlighted = new Set<SimpleSlug>()
    if (id !== null) {
      highlighted.add(id)
      for (const l of linksOfNode.get(id)!) highlighted.add(l.source.id).add(l.target.id)
    }

    // while hovering, everything but the immediate neighbours fades
    tweens.removeAll()
    const fade = (target: Container, alpha: number) => {
      if (target.alpha !== alpha) tweens.add(new Tweened(target).to({ alpha }, 200).start())
    }
    fade(linkContainer, id === null ? 1 : 0.2)
    for (const n of nodeRenderData) {
      const dimmed = id !== null && focusOnHover && !highlighted.has(n.simulationData.id)
      fade(n.gfx, dimmed ? 0.2 : 1)
    }

    drawActiveLinks()
    requestRender()
  }

  function openNode(id: SimpleSlug) {
    const targ = resolveRelative(fullSlug, id)
    window.spaNavigate(new URL(targ, window.location.toString()))
  }

  // best connected first, so that these get their label first
  for (const n of [...graphData.nodes].sort((a, b) => b.degree - a.degree)) {
    const isTagNode = n.id.startsWith("tags/")
    const gfx = new Graphics({
      interactive: true,
      label: n.id,
      eventMode: "static",
      hitArea: new Circle(0, 0, nodeRadius(n)),
      cursor: "pointer",
    })
      .circle(0, 0, nodeRadius(n))
      .fill({ color: isTagNode ? computedStyleMap["--light"] : color(n) })
      .on("pointerover", () => setHovered(n.id))
      .on("pointerleave", () => setHovered(null))

    if (isTagNode) {
      gfx.stroke({ width: 2, color: computedStyleMap["--tertiary"] })
    }

    if (!enableDrag) {
      // the node moves along when panning, so a pan that starts on a node is not a click
      let pressedAt = { x: 0, y: 0 }
      gfx.on("pointerdown", (e) => {
        pressedAt = { x: e.global.x, y: e.global.y }
      })
      gfx.on("pointertap", (e) => {
        const moved = Math.hypot(e.global.x - pressedAt.x, e.global.y - pressedAt.y)
        if (moved <= CLICK_TOLERANCE_PX) openNode(n.id)
      })
    }

    nodesContainer.addChild(gfx)
    nodeRenderData.push({
      simulationData: n,
      gfx,
      shortTitle: shortenTitle(n.text, MAX_LABEL_CHARS),
    })
  }

  // --- labels: created when first needed, only inside the view ---
  const labelStyle = new TextStyle({
    fontSize: fontSize * 15,
    fill: computedStyleMap["--dark"],
    fontFamily: computedStyleMap["--bodyFont"],
  })

  function createLabel(text: string): Text {
    const label = new Text({
      eventMode: "none",
      text,
      anchor: LABEL_ANCHOR,
      style: labelStyle,
      resolution: window.devicePixelRatio * 2,
    })
    labelsContainer.addChild(label)
    return label
  }

  // the hovered node shows its full title, in front of the others
  const hoverLabel = createLabel("")
  hoverLabel.zIndex = 1
  labelsContainer.sortableChildren = true

  // Returns true while there are labels left to create in a next frame.
  function updateLabels(): boolean {
    const { k } = currentTransform
    const labelSize = (labelStyle.fontSize * k) / scale
    const place = (label: Text, n: NodeData) => label.position.set(screenX(n), screenY(n))
    const boxOf = (n: NodeData, text: string, size: number) => {
      const x = currentTransform.applyX(screenX(n))
      const y = currentTransform.applyY(screenY(n))
      return { x, y, box: labelBox(text, x, y, size) }
    }

    const hovered = nodeRenderData.find((n) => n.simulationData.id === hoveredNodeId)
    hoverLabel.visible = hovered !== undefined
    if (hovered) {
      hoverLabel.text = hovered.simulationData.text
      hoverLabel.scale.set(1.1 / scale)
      place(hoverLabel, hovered.simulationData)
    }

    for (const { label } of nodeRenderData) if (label) label.visible = false

    // labels fade in when zooming in
    const zoomOpacity = Math.max((k * opacityScale - 1) / 3.75, 0)
    if (zoomOpacity === 0) return false

    const candidates = nodeRenderData
      .filter((n) => n !== hovered)
      .map((n) => ({ n, ...boxOf(n.simulationData, n.shortTitle, labelSize) }))
    const reserved = hovered
      ? [boxOf(hovered.simulationData, hovered.simulationData.text, labelSize * 1.1).box]
      : []

    let created = 0
    for (const { n } of pickLabels(candidates, { width, height }, MAX_LABELS, reserved)) {
      if (!n.label) {
        if (created === NEW_LABELS_PER_FRAME) return true
        n.label = createLabel(n.shortTitle)
        n.label.scale.set(1 / scale)
        created++
      }
      n.label.visible = true
      n.label.alpha = zoomOpacity
      place(n.label, n.simulationData)
    }
    return false
  }

  if (enableDrag) {
    select<HTMLCanvasElement, NodeData | undefined>(app.canvas).call(
      drag<HTMLCanvasElement, NodeData | undefined>()
        .container(() => app.canvas)
        .subject(() => graphData.nodes.find((n) => n.id === hoveredNodeId))
        .on("start", function dragstarted(event) {
          if (!event.active) simulation.alphaTarget(1).restart()
          event.subject.fx = event.subject.x
          event.subject.fy = event.subject.y
          event.subject.__initialDragPos = {
            x: event.subject.x,
            y: event.subject.y,
            fx: event.subject.fx,
            fy: event.subject.fy,
          }
          dragStartTime = Date.now()
          dragging = true
        })
        .on("drag", function dragged(event) {
          const initPos = event.subject.__initialDragPos
          event.subject.fx = initPos.x + (event.x - initPos.x) / currentTransform.k
          event.subject.fy = initPos.y + (event.y - initPos.y) / currentTransform.k
        })
        .on("end", function dragended(event) {
          if (!event.active) simulation.alphaTarget(0)
          event.subject.fx = null
          event.subject.fy = null
          dragging = false
          setHovered(hoveredNodeId)

          // if the time between mousedown and mouseup is short, we consider it a click
          if (Date.now() - dragStartTime < 500) openNode(event.subject.id)
        }),
    )
  }

  if (enableZoom) {
    const zoomBehavior = zoom<HTMLCanvasElement, NodeData>()
      .extent([
        [0, 0],
        [width, height],
      ])
      .scaleExtent([0.25, 4])
      .on("zoom", ({ transform }) => {
        if (signal.aborted) return
        currentTransform = transform
        stage.scale.set(transform.k, transform.k)
        stage.position.set(transform.x, transform.y)
        requestRender()
      })
    const canvas = select<HTMLCanvasElement, NodeData>(app.canvas).call(zoomBehavior)
    if (!animate) canvas.call(zoomBehavior.transform, fitToView())
  }

  // the finished layout can be larger than the canvas: zoom out until every node is in view
  function fitToView() {
    const margin = 20
    const xs = graphData.nodes.map(screenX)
    const ys = graphData.nodes.map(screenY)
    const [left, right] = [Math.min(...xs) - margin, Math.max(...xs) + margin]
    const [top, bottom] = [Math.min(...ys) - margin, Math.max(...ys) + margin]
    const k = Math.min(1, width / (right - left), height / (bottom - top))
    return zoomIdentity
      .translate(width / 2, height / 2)
      .scale(k)
      .translate(-(left + right) / 2, -(top + bottom) / 2)
  }

  // d3 stops ticking by itself once the layout has settled
  simulation.on("tick", () => {
    positionsChanged = true
    requestRender()
  })
  requestRender()
}

function startGraph(container: HTMLElement, slug: FullSlug): () => void {
  const controller = new AbortController()
  renderGraph(container, slug, controller.signal).catch((err) => {
    controller.abort()
    removeAllChildren(container)
    console.error("Could not render graph", err)
  })
  return () => controller.abort()
}

let localGraphCleanups: (() => void)[] = []
let globalGraphCleanups: (() => void)[] = []

function cleanupLocalGraphs() {
  for (const cleanup of localGraphCleanups) {
    cleanup()
  }
  localGraphCleanups = []
}

function cleanupGlobalGraphs() {
  for (const cleanup of globalGraphCleanups) {
    cleanup()
  }
  globalGraphCleanups = []
}

document.addEventListener("nav", (e: CustomEventMap["nav"]) => {
  const slug = e.detail.url
  addToVisited(simplifySlug(slug))

  function renderLocalGraph() {
    cleanupLocalGraphs()
    const localGraphContainers = document.getElementsByClassName("graph-container")
    for (const container of localGraphContainers) {
      localGraphCleanups.push(startGraph(container as HTMLElement, slug))
    }
  }

  renderLocalGraph()
  const handleThemeChange = () => {
    renderLocalGraph()
  }

  document.addEventListener("themechange", handleThemeChange)
  window.addCleanup(() => {
    document.removeEventListener("themechange", handleThemeChange)
  })

  const containers = [...document.getElementsByClassName("global-graph-outer")] as HTMLElement[]
  let escapeRegistered = false
  function renderGlobalGraph() {
    cleanupGlobalGraphs()
    const slug = getFullSlug(window)
    for (const container of containers) {
      container.classList.add("active")
      const sidebar = container.closest(".sidebar") as HTMLElement
      if (sidebar) {
        sidebar.style.zIndex = "1"
      }

      const graphContainer = container.querySelector(".global-graph-container") as HTMLElement
      if (!escapeRegistered) registerEscapeHandler(container, hideGlobalGraph)
      if (graphContainer) {
        globalGraphCleanups.push(startGraph(graphContainer, slug))
      }
    }
    escapeRegistered = true
  }

  function hideGlobalGraph() {
    cleanupGlobalGraphs()
    for (const container of containers) {
      container.classList.remove("active")
      const sidebar = container.closest(".sidebar") as HTMLElement
      if (sidebar) {
        sidebar.style.zIndex = ""
      }
    }
  }

  function shortcutHandler(e: HTMLElementEventMap["keydown"]) {
    if (e.key === "g" && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
      e.preventDefault()
      const anyGlobalGraphOpen = containers.some((container) =>
        container.classList.contains("active"),
      )
      anyGlobalGraphOpen ? hideGlobalGraph() : renderGlobalGraph()
    }
  }

  const containerIcons = document.getElementsByClassName("global-graph-icon")
  Array.from(containerIcons).forEach((icon) => {
    icon.addEventListener("click", renderGlobalGraph)
    window.addCleanup(() => icon.removeEventListener("click", renderGlobalGraph))
  })

  document.addEventListener("keydown", shortcutHandler)
  window.addCleanup(() => {
    document.removeEventListener("keydown", shortcutHandler)
    cleanupLocalGraphs()
    cleanupGlobalGraphs()
  })
})
