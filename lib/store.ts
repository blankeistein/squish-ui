import * as React from "react"

/** A value that survives page changes and reloads, shared by every component that reads it. */
export function createStore<T>(key: string, initial: T, onChange?: (value: T) => void) {
  let current: T | undefined
  const listeners = new Set<() => void>()

  function get(): T {
    if (current === undefined) {
      current = initial
      try {
        const saved = localStorage.getItem(key)
        if (saved) {
          current = JSON.parse(saved) as T
          onChange?.(current)
        }
      } catch {
        // Storage can be blocked or hold something unreadable. The default is fine.
      }
    }
    return current
  }

  function set(value: T) {
    current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Not saved, but it still works for this visit.
    }
    onChange?.(value)
    listeners.forEach((listener) => listener())
  }

  /** Another tab, or an example in a frame, changed the value. */
  function follow(event: StorageEvent) {
    if (event.key !== key) return
    try {
      current = event.newValue ? (JSON.parse(event.newValue) as T) : initial
    } catch {
      return
    }
    onChange?.(current)
    listeners.forEach((listener) => listener())
  }

  function subscribe(listener: () => void) {
    if (!listeners.size) window.addEventListener("storage", follow)
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
      if (!listeners.size) window.removeEventListener("storage", follow)
    }
  }

  function useStore() {
    return [React.useSyncExternalStore(subscribe, get, () => initial), set] as const
  }

  return { useStore }
}
