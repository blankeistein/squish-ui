type Piece = {
  x: number
  y: number
  speedX: number
  speedY: number
  size: number
  turn: number
  spin: number
  round: boolean
  colour: string
}

const COLOURS = ["--primary", "--pop", "--success", "--destructive", "--chart-3"]
const GRAVITY = 1500

let canvas: HTMLCanvasElement | null = null
let pieces: Piece[] = []

/**
 * Throws confetti in the colours of the theme, up from an element or a point on
 * the screen. It never blocks the page, and stays away when someone asked for
 * less motion.
 */
function confetti(from?: Element | { x: number; y: number } | null, { count = 80 } = {}) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  let origin = { x: window.innerWidth / 2, y: window.innerHeight * 0.6 }
  if (from instanceof Element) {
    const box = from.getBoundingClientRect()
    origin = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
  } else if (from) origin = from

  const style = getComputedStyle(from instanceof Element ? from : document.documentElement)
  const colours = COLOURS.map((name) => style.getPropertyValue(name).trim()).filter(Boolean)
  // Reaches higher on a big screen, and stays inside a small one.
  const power = Math.min(1100, 620 + window.innerWidth * 0.3)

  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.7
    const speed = power * (0.35 + Math.random() * 0.75)
    pieces.push({
      ...origin,
      speedX: Math.cos(angle) * speed,
      speedY: Math.sin(angle) * speed,
      size: 7 + Math.random() * 7,
      turn: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 16,
      round: i % 4 === 0,
      colour: colours[i % colours.length] ?? "#ffb01f",
    })
  }
  if (!canvas) start()
}

function start() {
  const layer = (canvas = document.createElement("canvas"))
  layer.setAttribute("aria-hidden", "true")
  layer.dataset.slot = "confetti"
  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    zIndex: "100",
    pointerEvents: "none",
  })
  document.body.append(layer)
  const context = layer.getContext("2d")!
  let last = performance.now()

  function draw(now: number) {
    const time = Math.min(0.05, Math.max(0, now - last) / 1000)
    last = now
    const scale = window.devicePixelRatio || 1
    const { clientWidth: width, clientHeight: height } = layer
    if (layer.width !== Math.round(width * scale) || layer.height !== Math.round(height * scale)) {
      layer.width = Math.round(width * scale)
      layer.height = Math.round(height * scale)
    }
    context.setTransform(scale, 0, 0, scale, 0, 0)
    context.clearRect(0, 0, width, height)

    pieces = pieces.filter((piece) => piece.y < height + 20)
    for (const piece of pieces) {
      // Paper is light: the air stops it soon, and it flutters down.
      piece.speedX *= 1 - 1.6 * time
      piece.speedY = Math.min(piece.speedY + GRAVITY * time, 420)
      piece.x += piece.speedX * time + Math.sin(piece.turn) * 40 * time
      piece.y += piece.speedY * time
      piece.turn += piece.spin * time

      context.save()
      context.translate(piece.x, piece.y)
      context.rotate(piece.turn * 0.6)
      context.scale(1, piece.round ? 1 : Math.cos(piece.turn))
      context.fillStyle = piece.colour
      context.beginPath()
      if (piece.round) context.arc(0, 0, piece.size / 2, 0, Math.PI * 2)
      else context.roundRect(-piece.size / 2, -piece.size * 0.35, piece.size, piece.size * 0.7, 2)
      context.fill()
      context.restore()
    }

    if (pieces.length) requestAnimationFrame(draw)
    else {
      layer.remove()
      canvas = null
    }
  }
  requestAnimationFrame(draw)
}

export { confetti }
