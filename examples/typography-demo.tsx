import { Typography } from "@/registry/squish/ui/typography"

export default function Example() {
  return (
    <article className="grid max-w-prose gap-5">
      <Typography variant="h1" render={<h2 />}>
        How to keep a sourdough alive
      </Typography>
      <Typography variant="lead">
        It wants flour, water and a little attention. That is all.
      </Typography>
      <Typography variant="h2" className="mt-5">Feed it once a week</Typography>
      <Typography>
        Take the jar out of the fridge and stir in{" "}
        <Typography variant="link" href="#flour">the same flour</Typography> you
        started with. Leave it on the counter until it has doubled.
      </Typography>
      <Typography variant="blockquote">
        If it smells like yoghurt, it is happy. If it smells like nail polish, it
        is hungry.
      </Typography>
      <Typography variant="h3" className="mt-5">What you need</Typography>
      <Typography variant="ul">
        <li>A clean jar with a loose lid</li>
        <li>50 grams of flour</li>
        <li>50 grams of water, not too cold</li>
      </Typography>
      <Typography variant="muted">Last changed on 4 May.</Typography>
    </article>
  )
}
