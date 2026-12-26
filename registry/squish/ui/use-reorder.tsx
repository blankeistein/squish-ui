import * as React from "react"

/**
 * Lets the children of a list glide to their new place when their order changes.
 * The list needs `relative`, and each child a `key`. While `held` is true it
 * waits, so you can move the children yourself with an inline `translate`.
 */
function useReorder(
  list: React.RefObject<HTMLElement | null>,
  held?: React.RefObject<boolean>
) {
  const last = React.useRef(new Map<Element, number>())

  React.useLayoutEffect(() => {
    if (held?.current) return
    const children = Array.from(list.current?.children ?? []) as HTMLElement[]
    const known = children.filter((child) => last.current.has(child))
    const before = Array.from(last.current.keys()).filter((child) => children.includes(child as HTMLElement))
    const moved = known.some((child, index) => child !== before[index])
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    for (const child of known) {
      const { translate } = getComputedStyle(child)
      const shift = translate === "none" ? 0 : parseFloat(translate.split(" ")[1] ?? "0")
      const dropped = child.style.translate !== ""
      const by = last.current.get(child)! + shift - child.offsetTop
      if (dropped) child.style.translate = ""
      if (still || !(moved || dropped) || Math.abs(by) < 1) continue
      child.animate([{ translate: `0 ${by}px` }, { translate: "0 0" }], {
        duration: 380,
        easing: "cubic-bezier(0.34, 1.3, 0.64, 1)",
      })
    }
    last.current = new Map(children.map((child) => [child, child.offsetTop]))
  })
}

export { useReorder }
