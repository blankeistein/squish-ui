"use client"

import * as React from "react"

const COLOURS = ["--primary", "--pop", "--success", "--chart-3", "--chart-5"]

/** Little keys falling from the top, once. Nothing for people who prefer less motion. */
export function Confetti({ count = 60 }: { count?: number }) {
  const box = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const animations = Array.from(box.current!.children, (piece) =>
      piece.animate(
        [
          { transform: "translate(0, -10vh) rotate(0deg)", opacity: 1 },
          { opacity: 1, offset: 0.8 },
          {
            transform: `translate(${(Math.random() - 0.5) * 30}vw, 110vh) rotate(${(Math.random() - 0.5) * 1080}deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 2200 + Math.random() * 1800,
          delay: Math.random() * 700,
          easing: "cubic-bezier(0.2, 0.4, 0.6, 1)",
        }
      )
    )
    return () => animations.forEach((animation) => animation.cancel())
  }, [])

  return (
    <div
      ref={box}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute top-0 h-3 w-4 rounded-[4px] opacity-0"
          style={{
            left: `${(i * 61.8) % 100}%`,
            background: `var(${COLOURS[i % COLOURS.length]})`,
          }}
        />
      ))}
    </div>
  )
}
