import Link from "next/link"
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  HouseIcon,
  InfoIcon,
  MousePointer2Icon,
  PencilIcon,
  SettingsIcon,
  ShareIcon,
  SoupIcon,
  TrashIcon,
  XIcon,
} from "lucide-react"
import { cn } from "cn"

import { COMPONENTS, type ComponentName } from "@/lib/components"
import { DOCS } from "@/lib/docs"
import { EXAMPLES } from "@/lib/generated/code"
import { Button } from "@/registry/squish/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/registry/squish/ui/pagination"

/** Still pictures of components that only show after a press, or are too wide. */
const STILLS: Partial<Record<ComponentName, React.ReactNode>> = {
  "alert-dialog": (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Cancel your booking?</CardTitle>
        <CardDescription>Someone on the waiting list gets your table.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-end gap-3">
        <Button size="sm" variant="outline">Keep it</Button>
        <Button size="sm" variant="destructive">Cancel</Button>
      </CardContent>
    </Card>
  ),
  carousel: (
    <div className="grid justify-items-center gap-5">
      <div className="flex gap-4 [&>*]:h-36 [&>*]:w-48 [&>*]:justify-center [&>*]:text-center [&>*]:text-6xl">
        <Card className="bg-pop">🫐</Card>
        <Card className="bg-primary">🍋</Card>
        <Card className="bg-success">🥕</Card>
      </div>
      <div className="flex gap-3 [&>span]:h-3 [&>span]:w-3 [&>span]:rounded-full [&>span]:bg-input">
        <span />
        <span className="w-8! bg-primary!" />
        <span />
        <span />
      </div>
    </div>
  ),
  chart: (
    <div className="flex h-44 w-72 items-end gap-3 border-b-2 border-border">
      {[45, 60, 52, 74, 100, 82].map((height, i) => (
        <span
          key={i}
          className="flex-1 rounded-t-[calc(var(--radius)*0.6)] bg-(--chart-1) nth-[5]:bg-(--chart-2)"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  ),
  "context-menu": (
    <div className="relative h-54 w-84">
      <div className="absolute inset-x-0 top-2 h-34 rounded-(--radius) border-2 border-dashed border-input" />
      <MousePointer2Icon className="absolute top-10 left-20 size-7 fill-foreground" />
      <Card className="absolute top-16 left-27 w-48 gap-0 rounded-[calc(var(--radius)*0.8+6px)] p-1.5 [&_svg]:size-5 [&_svg]:stroke-[2.75]">
        <span className="flex h-11 items-center gap-2.5 rounded-[calc(var(--radius)*0.8)] bg-secondary px-3 text-secondary-foreground">
          <PencilIcon /> Rename
        </span>
        <span className="flex h-11 items-center gap-2.5 px-3"><CopyIcon /> Duplicate</span>
        <span className="flex h-11 items-center gap-2.5 px-3 text-destructive-text"><TrashIcon /> Delete</span>
      </Card>
    </div>
  ),
  dialog: (
    <Card className="relative w-80">
      <XIcon className="absolute top-6 right-6 size-5 stroke-[2.75] text-muted-foreground" />
      <CardHeader>
        <CardTitle>Rename board</CardTitle>
        <CardDescription>Everyone sees the new name.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-end">
        <Button size="sm">Save</Button>
      </CardContent>
    </Card>
  ),
  "dropdown-menu": (
    <Card className="w-56 gap-0 rounded-[calc(var(--radius)*0.8+6px)] p-1.5 [&_svg]:size-5 [&_svg]:stroke-[2.75]">
      <span className="flex h-11 items-center gap-2.5 px-3"><PencilIcon /> Rename</span>
      <span className="flex h-11 items-center gap-2.5 rounded-[calc(var(--radius)*0.8)] bg-secondary px-3"><CopyIcon /> Duplicate</span>
      <span className="flex h-11 items-center gap-2.5 px-3 text-destructive-text"><TrashIcon /> Delete</span>
    </Card>
  ),
  drawer: (
    <div className="flex h-54 w-84 items-end rounded-(--radius) bg-muted p-2.5 pb-4">
      <Card className="w-full gap-4 p-4 pt-2.5">
        <span className="mx-auto h-1.5 w-12 rounded-full bg-border" />
        <span className="text-lg leading-tight font-extrabold">Water goal</span>
        <Button size="sm" className="mb-1">Save</Button>
      </Card>
    </div>
  ),
  "hover-card": (
    <div className="grid justify-items-center gap-2.5">
      <span className="font-bold text-primary-text underline decoration-2 underline-offset-4">Cleo Marsh</span>
      <Card className="w-64 flex-row items-center gap-3 rounded-[calc(var(--radius)*1.2)] p-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/faces/cat.svg" alt="" loading="lazy" className="size-12 rounded-full" />
        <span className="leading-tight font-extrabold">
          Cleo Marsh
          <span className="block text-sm font-medium text-muted-foreground">212 photos</span>
        </span>
      </Card>
    </div>
  ),
  "navigation-menu": (
    <div className="grid w-80 gap-2.5 font-bold">
      <div className="flex gap-1 [&>span]:flex [&>span]:h-11 [&>span]:items-center [&>span]:gap-1.5 [&>span]:rounded-(--radius) [&>span]:px-4">
        <span className="bg-secondary text-secondary-foreground">
          Trips <ChevronDownIcon className="size-5 rotate-180 stroke-[2.75]" />
        </span>
        <span>Help <ChevronDownIcon className="size-5 stroke-[2.75] text-muted-foreground" /></span>
        <span>Prices</span>
      </div>
      <Card className="grid grid-cols-2 gap-0 rounded-[calc(var(--radius)*1.2)] p-2 [&>span]:rounded-[calc(var(--radius)*0.8)] [&>span]:px-3 [&>span]:py-2.5">
        <span className="bg-accent">Mountains</span>
        <span>Cycling</span>
        <span>Camping</span>
        <span>City walks</span>
      </Card>
    </div>
  ),
  pagination: (
    <Pagination>
      <PaginationContent>
        {[<ChevronLeftIcon key="previous" />, 1, 2, 3, <ChevronRightIcon key="next" />].map(
          (page, index) => (
            <PaginationItem key={index}>
              <PaginationLink isActive={page === 2}>{page}</PaginationLink>
            </PaginationItem>
          )
        )}
      </PaginationContent>
    </Pagination>
  ),
  popover: (
    <div className="flex flex-col items-center gap-3">
      <Card className="w-64 gap-0.5 rounded-[calc(var(--radius)*1.2)] p-4.5">
        <span className="text-lg leading-snug font-extrabold">Days in a row</span>
        <span className="text-sm text-muted-foreground">Miss one and it starts again.</span>
      </Card>
      <Button size="sm">What is a streak?</Button>
    </div>
  ),
  sheet: (
    <div className="flex h-54 w-84 justify-end rounded-(--radius) bg-muted p-2.5 pb-4">
      <Card className="w-44 gap-4 p-4">
        <span className="text-lg leading-tight font-extrabold">Your basket</span>
        <span className="h-3 w-24 rounded-full bg-secondary" />
        <span className="h-3 w-16 rounded-full bg-secondary" />
        <Button size="sm" className="mt-auto mb-1">Pay</Button>
      </Card>
    </div>
  ),
  sidebar: (
    <div className="flex h-54 w-84 overflow-clip rounded-(--radius) border-2 border-border bg-background font-bold [&_svg]:size-5 [&_svg]:stroke-[2.75]">
      <div className="grid w-42 content-start gap-1 border-r-2 border-border bg-card p-2.5 text-card-foreground [&>span]:flex [&>span]:h-11 [&>span]:items-center [&>span]:gap-2.5 [&>span]:rounded-[calc(var(--radius)*0.7)] [&>span]:border-2 [&>span]:border-transparent [&>span]:px-2.5">
        <span className="border-secondary-edge! bg-secondary text-secondary-foreground">
          <HouseIcon /> Home
        </span>
        <span><SoupIcon /> Recipes</span>
        <span><CalendarIcon /> Meal plan</span>
        <span><SettingsIcon /> Settings</span>
      </div>
      <div className="grid flex-1 content-start gap-3 p-4">
        <span className="h-4 w-20 rounded-full bg-secondary" />
        <span className="h-18 rounded-(--radius) bg-muted" />
        <span className="h-18 rounded-(--radius) bg-muted" />
      </div>
    </div>
  ),
  sonner: (
    <Card className="w-80 flex-row items-center gap-3 rounded-[calc(var(--radius)*1.2)] p-4 font-bold">
      <span className="grid size-9 place-items-center rounded-full bg-pop text-pop-foreground">
        <InfoIcon className="size-5 stroke-3" />
      </span>
      Two people joined
    </Card>
  ),
  toast: (
    <Card className="w-80 flex-row items-center gap-3 rounded-[calc(var(--radius)*1.2)] p-4 font-bold">
      <span className="grid size-9 place-items-center rounded-full bg-success text-success-foreground">
        <CheckIcon className="size-5 stroke-3" />
      </span>
      Changes saved
    </Card>
  ),
  tooltip: (
    <div className="flex flex-col items-center gap-3">
      <span className="relative rounded-[calc(var(--radius)*0.65)] bg-foreground px-3.5 py-2 text-sm font-bold text-background after:absolute after:-bottom-1 after:left-1/2 after:size-3 after:-translate-x-1/2 after:rotate-45 after:rounded-[3px] after:bg-foreground">
        Share
      </span>
      <Button size="icon" variant="outline" aria-label="Share">
        <ShareIcon />
      </Button>
    </div>
  ),
}

/** Examples that read better small than the main one. */
const SMALLER: Partial<Record<ComponentName, string>> = {
  "code-block": "code-block-server",
  field: "field-error",
  "input-otp": "input-otp-check",
}

/** Taller than the frame. They start at the top and run off the bottom. */
const TALL = new Set<ComponentName>([
  "accordion", "attachment", "calendar", "card", "command", "data-table", "direction", "empty", "questionnaire", "radio-card",
  "scroll-area", "table", "trace", "typography",
])

async function Thumbnail({ name }: { name: ComponentName }) {
  const still = STILLS[name]
  if (still) return still
  const { default: Demo } = await EXAMPLES[SMALLER[name] ?? DOCS[name].examples[0].file].load()
  return <Demo />
}

export function Gallery() {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {COMPONENTS.map(({ name, title, summary }) => (
        <li
          key={name}
          className="squish group relative flex flex-col overflow-clip rounded-[calc(var(--radius)*1.35)] border-2 border-border bg-card [--edge:var(--card-edge)] [--squish-x:1] [--squish-y:0.985] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-[calc(var(--depth)+2px)] has-[a:focus-visible]:outline-ring"
        >
          <div
            inert
            className={cn(
              "flex h-44 items-center justify-center overflow-hidden border-b-2 border-border bg-background",
              TALL.has(name) && "items-start pt-6"
            )}
          >
            <div className="flex w-90 shrink-0 scale-75 justify-center in-[.pt-6]:origin-top">
              <Thumbnail name={name} />
            </div>
          </div>
          <div className="px-5 py-4">
            <h3 className="text-lg leading-tight font-extrabold">
              <Link
                href={`/docs/components/${name}`}
                className="outline-none after:absolute after:inset-0 after:z-10"
              >
                {title}
              </Link>
            </h3>
            <p className="text-sm text-muted-foreground">{summary}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
