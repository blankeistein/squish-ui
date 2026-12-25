/** Tiny drawn faces, so the avatar demos need no photos. */
function face(background: string, fur: string, ears: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${background}"/>${ears}<circle cx="32" cy="38" r="21" fill="${fur}"/><circle cx="24" cy="36" r="3" fill="#0b293f"/><circle cx="40" cy="36" r="3" fill="#0b293f"/><path d="M26 44q6 6 12 0" fill="none" stroke="#0b293f" stroke-width="3" stroke-linecap="round"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export const FACES = {
  bear: face("#ffb01f", "#8a5a34", '<g fill="#8a5a34"><circle cx="16" cy="20" r="8"/><circle cx="48" cy="20" r="8"/></g>'),
  cat: face("#8b4dff", "#ffffff", '<path d="M13 34 14 11 31 22zM51 34 50 11 33 22z" fill="#fff"/>'),
  frog: face("#259ef5", "#5fd068", '<g fill="#5fd068"><circle cx="20" cy="19" r="8"/><circle cx="44" cy="19" r="8"/></g>'),
}
