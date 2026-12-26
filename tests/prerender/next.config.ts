import path from "node:path"
import type { NextConfig } from "next"

/** New Next.js projects turn this on. It refuses the clock and random values while prerendering. */
const nextConfig: NextConfig = {
  cacheComponents: true,
  typescript: { ignoreBuildErrors: true },
  turbopack: { root: path.resolve(import.meta.dirname, "../..") },
}

export default nextConfig
