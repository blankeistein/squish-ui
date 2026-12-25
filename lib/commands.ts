import { REPO } from "./site"

/** Commands for each package manager, for one or more registry items. */
export const installWith = {
  npm: (...items: string[]) => command("npx shadcn@latest", items),
  pnpm: (...items: string[]) => command("pnpm dlx shadcn@latest", items),
  yarn: (...items: string[]) => command("yarn dlx shadcn@latest", items),
  bun: (...items: string[]) => command("bunx --bun shadcn@latest", items),
}
export type Manager = keyof typeof installWith

function command(cli: string, items: string[]) {
  return `${cli} add ${items.map((item) => `${REPO}/${item}`).join(" ")}`
}
