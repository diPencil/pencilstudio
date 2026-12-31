import {
  Bodies,
  Body,
  Composite,
  Constraint,
  Engine,
  Sleeping,
} from "matter-js"

export function startStackPhysics(root: HTMLElement) {
  const tags = Array.from(
    root.querySelectorAll<HTMLElement>("[data-stack-tag]"),
  )
  const copy = root.querySelector<HTMLElement>("[data-solid]")
  if (!copy || !tags.length) return
  const engine = Engine.create({ enableSleeping: true })
  const world = engine.world
  const signal = new AbortController()
  let bodies: Body[] = []
  let next = 0,
    delay = 0
  let frame = 0,
    visible = false,
    previous = 0
  let drag:
    | {
        joint: Constraint
        id: number
        origin: { x: number; y: number }
        moved: boolean
      }
    | undefined
  let skipClick = false
  const dimensions = tags.map((tag) => ({
    w: tag.offsetWidth,
    h: tag.offsetHeight,
  }))
  const settled = new Set<Body>()
  function draw() {
    for (let i = 0; i < next; i++) {
      const body = bodies[i]
      if (body.isSleeping && settled.has(body)) continue
      if (body.isSleeping) settled.add(body)
      else settled.delete(body)
      const { w, h } = dimensions[i]
      const tag = tags[i]
      // A capsule is symmetric. Keep its label readable after a tumble.
      const angle = body.angle - Math.round(body.angle / Math.PI) * Math.PI
      const x = body.position.x - w / 2
      const y = body.position.y - h / 2
      tag.style.transform = `translate3d(${x}px,${y}px,0) rotate(${angle}rad)`
      if (!tag.style.visibility) tag.style.visibility = "visible"
    }
  }
  const step = 1000 / 60
  let accumulated = 0
  function advance(now: number) {
    frame = 0
    if (!visible) return
    const elapsed = Math.max(0, Math.min(3 * step, now - previous))
    delay -= elapsed
    if (next < bodies.length && delay <= 0) {
      Composite.add(world, bodies[next++])
      delay = 140
    }
    accumulated += elapsed
    while (accumulated >= step) {
      Engine.update(engine, step)
      accumulated -= step
    }
    previous = now
    draw()
    if (drag || next < bodies.length || bodies.some((b) => !b.isSleeping))
      frame = requestAnimationFrame(advance)
  }
  function wake() {
    if (!visible || frame) return
    previous = performance.now()
    frame = requestAnimationFrame(advance)
  }
  function build() {
    if (!copy) return
    Composite.clear(world, false)
    settled.clear()
    Engine.clear(engine)
    drag = undefined
    const width = root.clientWidth,
      height = root.clientHeight
    const block = copy.getBoundingClientRect(),
      bounds = root.getBoundingClientRect()
    const top = block.top - bounds.top
    const bottom = top + block.height
    const narrow = width - block.width < 400
    const wall = { isStatic: true, friction: 0.4 }
    Composite.add(world, [
      Bodies.rectangle(width / 2, height + 100, width + 400, 200, wall),
      Bodies.rectangle(-100, 0, 200, height * 5, wall),
      Bodies.rectangle(width + 100, 0, 200, height * 5, wall),
      Bodies.rectangle(
        width / 2,
        top + block.height / 2,
        narrow ? width + 50 : block.width + 24,
        block.height + 32,
        { ...wall, chamfer: { radius: 18 } },
      ),
    ])
    // On phones the copy spans the full stage. Feed the lower pile from
    // beneath it so no tag has to pass through the text.
    const upperCount = narrow
      ? Math.min(12, Math.floor(width / 36))
      : tags.length
    next = upperCount
    delay = 100
    bodies = tags.map((tag, i) => {
      const w = tag.offsetWidth,
        h = tag.offsetHeight
      dimensions[i] = { w, h }
      const lower = i >= upperCount
      tag.style.removeProperty("visibility")
      // Spread the drops across both gutters so the central pile fits above the copy.
      const fraction = (i * 0.618 + 0.25) % 1
      let x = w / 2 + fraction * (width - w)
      if (!narrow) {
        const gutter = (width - block.width) / 2 - 12
        const side = w / 2 + fraction * (gutter - w)
        if (i % 5 === 2) {
          x = width / 2 + (fraction - 0.5) * (block.width - w)
        } else {
          x = i % 2 ? side : width - side
        }
      }
      const y = lower
        ? bottom + 24 + h / 2
        : -h - i * h * 0.96 - Math.random() * 50
      const body = Bodies.rectangle(x, y, w, h, {
        chamfer: { radius: h / 2, quality: 4 },
        friction: 0.3,
        frictionAir: 0.012,
        restitution: 0.35,
        density: 0.002,
      })
      Body.setAngle(body, (Math.random() - 0.5) * (lower ? 0.22 : 0.8))
      if (!lower) Composite.add(world, body)
      return body
    })
    draw()
    wake()
  }
  root.dataset.live = ""
  const resize = new ResizeObserver(build)
  resize.observe(root)
  resize.observe(copy)
  const viewport = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible) wake()
    },
    { threshold: 0.12 },
  )
  viewport.observe(root)
  function point(e: PointerEvent) {
    const rect = root.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }
  const options = { signal: signal.signal }
  root.addEventListener(
    "pointerdown",
    (e) => {
      skipClick = false
      if (!e.isPrimary || e.button !== 0 || !(e.target instanceof Element))
        return
      const tag = e.target.closest<HTMLElement>("[data-stack-tag]")
      if (!tag) return
      const body = bodies[tags.indexOf(tag)]
      if (!body) return
      const origin = point(e)
      Sleeping.set(body, false)
      const joint = Constraint.create({
        pointA: { ...origin },
        bodyB: body,
        pointB: {
          x: origin.x - body.position.x,
          y: origin.y - body.position.y,
        },
        length: 0,
        stiffness: 0.18,
        damping: 0.12,
      })
      drag = { joint, id: e.pointerId, origin, moved: false }
      Composite.add(world, joint)
      tag.querySelector("button")?.setPointerCapture(e.pointerId)
      wake()
    },
    options,
  )
  root.addEventListener(
    "pointermove",
    (e) => {
      if (!drag || drag.id !== e.pointerId) return
      const p = point(e)
      if (Math.hypot(p.x - drag.origin.x, p.y - drag.origin.y) > 5)
        drag.moved = true
      drag.joint.pointA = {
        x: Math.max(0, Math.min(root.clientWidth, p.x)),
        y: Math.max(0, Math.min(root.clientHeight, p.y)),
      }
    },
    options,
  )
  function release(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return
    skipClick = drag.moved
    Composite.remove(world, drag.joint)
    drag = undefined
  }
  for (const event of [
    "pointerup",
    "pointercancel",
    "lostpointercapture",
  ] as const)
    root.addEventListener(event, release, options)
  root.addEventListener(
    "click",
    (e) => {
      if (skipClick && e.detail) {
        e.preventDefault()
        e.stopPropagation()
      }
      skipClick = false
    },
    { ...options, capture: true },
  )
  return () => {
    signal.abort()
    resize.disconnect()
    viewport.disconnect()
    cancelAnimationFrame(frame)
    Composite.clear(world, false)
    Engine.clear(engine)
    delete root.dataset.live
    tags.forEach((tag) => {
      tag.style.removeProperty("transform")
      tag.style.removeProperty("visibility")
    })
  }
}
