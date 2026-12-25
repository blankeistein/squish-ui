import type { MetadataRoute } from "next"

import { BLOCKS } from "@/lib/blocks"
import { COMPONENTS } from "@/lib/components"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/docs", "/docs/theming", "/docs/components", "/examples"]
  return [
    ...pages,
    ...BLOCKS.map(({ name }) => `/examples/${name}`),
    ...COMPONENTS.map(({ name }) => `/docs/components/${name}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }))
}
