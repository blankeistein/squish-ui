import { EXAMPLES } from "@/lib/generated/code"

/** Shiki reads the clock on the server, so these need "use cache". The docs say so. */
const NEED_CACHE = ["code-block-lines", "code-block-server"]

export function generateStaticParams() {
  return Object.keys(EXAMPLES)
    .filter((example) => !NEED_CACHE.includes(example))
    .map((example) => ({ example }))
}

export default async function Page({ params }: { params: Promise<{ example: string }> }) {
  const { default: Demo } = await EXAMPLES[(await params).example].load()
  return <Demo />
}
