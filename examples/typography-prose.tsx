import { Prose } from "@/registry/squish/ui/typography"

// This could come from Markdown or a CMS.
const html = `
<h2>Release notes</h2>
<p>This version is about <strong>speed</strong>. Read <a href="#upgrade">how to upgrade</a> before you start.</p>
<h3>New</h3>
<ul>
  <li>Boards load twice as fast</li>
  <li>Press <code>N</code> for a new card
    <ul><li>It lands in the first column</li></ul>
  </li>
</ul>
<blockquote><p>Back up your boards first.</p></blockquote>
<table>
  <thead><tr><th>Plan</th><th>Boards</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Small</td><td>3</td><td>Free</td></tr>
    <tr><td>Team</td><td>No limit</td><td>$8</td></tr>
  </tbody>
</table>
<hr>
<p>Thanks to everyone who sent a report.</p>
`

export default function Example() {
  return <Prose dangerouslySetInnerHTML={{ __html: html }} />
}
