"use client"

import {
  ArchiveIcon,
  CopyIcon,
  HeartIcon,
  PencilIcon,
  ShareIcon,
  TrashIcon,
} from "lucide-react"

import { REPO } from "@/lib/site"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/squish/ui/accordion"
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/squish/ui/avatar"
import { Badge } from "@/registry/squish/ui/badge"
import { Button } from "@/registry/squish/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/squish/ui/card"
import { Checkbox } from "@/registry/squish/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/squish/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import { Input } from "@/registry/squish/ui/input"
import { Progress } from "@/registry/squish/ui/progress"
import { RadioCard, RadioCardGroup, RadioCardTitle } from "@/registry/squish/ui/radio-card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/squish/ui/select"
import { Slider } from "@/registry/squish/ui/slider"
import { Switch } from "@/registry/squish/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/squish/ui/tabs"
import { toast } from "@/registry/squish/ui/toast"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/squish/ui/tooltip"

import { CopyButton } from "./copy-button"
import { FACES } from "./faces"

const FLAVOURS = [
  { value: "vanilla", label: "Vanilla" },
  { value: "hazelnut", label: "Hazelnut" },
  { value: "caramel", label: "Caramel" },
  { value: "mango", label: "Mango" },
  { value: "peach", label: "Peach" },
]

const ITEMS = [
  {
    name: "button",
    title: "Button",
    text: "Drops by its full depth, flattens slightly, then springs back. Same variants and sizes as shadcn/ui, plus pop.",
    demo: (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-5">
          <Button>Default</Button>
          <Button variant="pop">Pop</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">
            <TrashIcon /> Delete
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
          <Button size="lg">Large</Button>
          <Button>Default</Button>
          <Button size="sm">Small</Button>
          <Button size="xs">Tiny</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-5">
          <Button size="icon-lg" variant="pop" aria-label="Like, large">
            <HeartIcon />
          </Button>
          <Button size="icon" variant="pop" aria-label="Like">
            <HeartIcon />
          </Button>
          <Button size="icon-sm" variant="pop" aria-label="Like, small">
            <HeartIcon />
          </Button>
          <Button size="icon-xs" variant="pop" aria-label="Like, tiny">
            <HeartIcon />
          </Button>
          <Button size="icon" variant="outline" aria-label="Delete">
            <TrashIcon />
          </Button>
        </div>
      </div>
    ),
  },
  {
    name: "input",
    title: "Input",
    text: "Sunk into the page instead of raised above it, so nobody mistakes it for a button.",
    demo: (
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid content-start gap-1.5 font-bold">
          Name
          <Input placeholder="Ada Lovelace" autoComplete="off" />
        </label>
        <label className="grid content-start gap-1.5 font-bold">
          Email
          <Input
            type="email"
            defaultValue="ada@example"
            aria-invalid
            aria-describedby="email-error"
            autoComplete="off"
          />
          <span id="email-error" className="text-sm font-medium">
            Add the ending, such as .com
          </span>
        </label>
      </div>
    ),
  },
  {
    name: "select",
    title: "Select",
    text: "The key stays pushed in while its list is open. Type a letter to jump to an option.",
    demo: (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-5">
        <Select items={FLAVOURS} defaultValue="hazelnut">
          <SelectTrigger aria-label="Syrup" className="w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Classic</SelectLabel>
              {FLAVOURS.slice(0, 3).map((f) => (
                <SelectItem key={f.value} value={f.value}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Fruity</SelectLabel>
              <SelectItem value="mango">Mango</SelectItem>
              <SelectItem value="peach" disabled>
                Peach
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select items={FLAVOURS}>
          <SelectTrigger aria-label="Topping" size="sm" className="w-40">
            <SelectValue placeholder="Topping" />
          </SelectTrigger>
          <SelectContent>
            {FLAVOURS.map((f) => (
              <SelectItem key={f.value} value={f.value}>
                {f.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select disabled>
          <SelectTrigger aria-label="Sold out" className="w-40">
            <SelectValue placeholder="Sold out" />
          </SelectTrigger>
        </Select>
      </div>
    ),
  },
  {
    name: "slider",
    title: "Slider",
    text: "The thumb is a small key that drops while you drag it. Pass two values for a range.",
    demo: (
      <div className="grid gap-3">
        <Slider defaultValue={40} aria-label="Volume" />
        <Slider
          defaultValue={[20, 70]}
          aria-label="Price range"
          getAriaLabel={(i) => (i === 0 ? "Lowest price" : "Highest price")}
        />
        <Slider defaultValue={60} disabled aria-label="Locked" />
      </div>
    ),
  },
  {
    name: "checkbox",
    title: "Checkbox",
    text: "A small key that stays pushed in when ticked. Supports a mixed state for partly selected groups.",
    demo: (
      <div className="flex flex-wrap gap-x-8 gap-y-5 font-bold">
        <label className="flex cursor-pointer items-center gap-3">
          <Checkbox defaultChecked /> Oat milk
        </label>
        <label className="flex cursor-pointer items-center gap-3">
          <Checkbox /> Extra shot
        </label>
        <label className="flex cursor-pointer items-center gap-3">
          <Checkbox indeterminate /> Some toppings
        </label>
        <label className="flex items-center gap-3">
          <Checkbox disabled /> Sold out
        </label>
      </div>
    ),
  },
  {
    name: "tabs",
    title: "Tabs",
    text: "One keycap slides under the label you pick. Also comes as a line, and works vertically.",
    demo: (
      <div className="grid gap-8 sm:grid-cols-2">
        <Tabs defaultValue="day">
          <TabsList>
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
          </TabsList>
          <TabsContent value="day">4 tasks today</TabsContent>
          <TabsContent value="week">19 tasks this week</TabsContent>
          <TabsContent value="month">62 tasks this month</TabsContent>
        </Tabs>
        <Tabs defaultValue="all">
          <TabsList variant="line">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="done">Done</TabsTrigger>
          </TabsList>
          <TabsContent value="all">12 orders</TabsContent>
          <TabsContent value="open">3 open orders</TabsContent>
          <TabsContent value="done">9 finished orders</TabsContent>
        </Tabs>
      </div>
    ),
  },
  {
    name: "radio-card",
    title: "Radio Card",
    text: "For choices that deserve room. The chosen card stays pushed halfway in, so selection never depends on colour alone.",
    demo: (
      <RadioCardGroup
        defaultValue="week"
        aria-label="Delivery"
        className="sm:grid-cols-3"
      >
        <RadioCard value="day">
          <RadioCardTitle>Daily</RadioCardTitle>
        </RadioCard>
        <RadioCard value="week">
          <RadioCardTitle>Weekly</RadioCardTitle>
        </RadioCard>
        <RadioCard value="month" disabled>
          <RadioCardTitle>Monthly</RadioCardTitle>
        </RadioCard>
      </RadioCardGroup>
    ),
  },
  {
    name: "switch",
    title: "Switch",
    text: "The thumb is a tiny keycap that stretches towards the other side while you hold it.",
    demo: (
      <div className="flex flex-wrap items-center gap-6">
        <Switch defaultChecked aria-label="Default, on" />
        <Switch aria-label="Default, off" />
        <Switch size="sm" defaultChecked aria-label="Small, on" />
        <Switch size="sm" aria-label="Small, off" />
        <Switch disabled defaultChecked aria-label="Disabled" />
      </div>
    ),
  },
  {
    name: "badge",
    title: "Badge",
    text: "Flat on purpose. Only things you can press have an edge, so a badge never looks like a button.",
    demo: (
      <div className="flex flex-wrap gap-2.5">
        <Badge>New</Badge>
        <Badge variant="pop">Beta</Badge>
        <Badge variant="success">Paid</Badge>
        <Badge variant="warning">Low stock</Badge>
        <Badge variant="destructive">Overdue</Badge>
        <Badge variant="secondary">Draft</Badge>
        <Badge variant="outline">
          <HeartIcon /> 24
        </Badge>
      </div>
    ),
  },
  {
    name: "avatar",
    title: "Avatar",
    text: "Shows initials until the picture loads. Group them to save room, or add a status dot.",
    demo: (
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <div className="flex items-center gap-4">
          <Avatar size="lg">
            <AvatarImage src={FACES.bear} alt="Bruno" />
            <AvatarFallback>BR</AvatarFallback>
            <AvatarBadge />
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-pop text-pop-foreground">AL</AvatarFallback>
            <AvatarBadge className="bg-warning" />
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>JO</AvatarFallback>
          </Avatar>
        </div>
        <AvatarGroup>
          <Avatar>
            <AvatarImage src={FACES.cat} alt="Cleo" />
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={FACES.frog} alt="Finn" />
            <AvatarFallback>FI</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={FACES.bear} alt="Bruno" />
            <AvatarFallback>BR</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
      </div>
    ),
  },
  {
    name: "accordion",
    title: "Accordion",
    text: "Press a title and the whole card drops, then stays half pushed in while it is open.",
    demo: (
      <Accordion defaultValue={["base"]}>
        <AccordionItem value="base">
          <AccordionTrigger>Do I need shadcn/ui first?</AccordionTrigger>
          <AccordionContent>
            Yes. Set up shadcn/ui in your project, add the Squish theme once, then
            add components one at a time.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="own">
          <AccordionTrigger>Can I change the code?</AccordionTrigger>
          <AccordionContent>
            Yes. Each component is copied into your project, so it is yours to
            edit. The licence is MIT.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="motion">
          <AccordionTrigger>What if someone turns off animations?</AccordionTrigger>
          <AccordionContent>
            Components follow the reduced motion setting. Controls still drop when
            pressed, without the bounce.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    name: "dropdown-menu",
    title: "Dropdown Menu",
    text: "Actions, checkboxes, single choices and submenus. Its button stays pushed in while the menu is open.",
    demo: (
      <div className="flex flex-wrap gap-x-4 gap-y-5">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button />}>Photo</DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <PencilIcon /> Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon /> Duplicate
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <ShareIcon /> Share
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem>Copy link</DropdownMenuItem>
                <DropdownMenuItem>Email</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem disabled>
              <ArchiveIcon /> Archive
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => toast.add({ title: "Photo deleted", type: "success" })}
            >
              <TrashIcon /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            View
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuLabel>Show</DropdownMenuLabel>
              <DropdownMenuCheckboxItem defaultChecked>Names</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Dates</DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup defaultValue="new">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuRadioItem value="new">Newest</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="old">Oldest</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
  {
    name: "dialog",
    title: "Dialog",
    text: "Bounces in over the page and leaves quickly. Escape or a click outside closes it.",
    demo: (
      <Dialog>
        <DialogTrigger render={<Button variant="destructive" />}>
          <TrashIcon /> Delete album
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete “Summer 2024”?</DialogTitle>
            <DialogDescription>
              All 48 photos go with it. You cannot undo this.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Keep it</DialogClose>
            <DialogClose
              render={<Button variant="destructive" />}
              onClick={() => toast.add({ title: "Album deleted", type: "success" })}
            >
              Delete album
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
  },
  {
    name: "toast",
    title: "Toast",
    text: "Short messages that stack in the corner. Hover to spread them out, swipe to dismiss.",
    demo: (
      <div className="flex flex-wrap gap-x-3 gap-y-5">
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Changes saved",
              description: "Everyone can see them now",
              type: "success",
            })
          }
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Message archived",
              type: "info",
              actionProps: {
                children: "Undo",
                onClick: () => toast.add({ title: "Message restored", type: "success" }),
              },
            })
          }
        >
          With undo
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Storage almost full",
              description: "120 MB left",
              type: "warning",
            })
          }
        >
          Warning
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.add({
              title: "Could not send",
              description: "Check your connection and try again",
              type: "error",
            })
          }
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.promise(new Promise((done) => setTimeout(done, 1800)), {
              loading: "Uploading photo",
              success: "Photo uploaded",
              error: "Upload failed",
            })
          }
        >
          Loading
        </Button>
      </div>
    ),
  },
  {
    name: "tooltip",
    title: "Tooltip",
    text: "Pops up on hover or keyboard focus to name an icon. Touch screens never show it, so keep an aria-label too.",
    demo: (
      <div className="flex flex-wrap gap-x-3 gap-y-5">
        {[
          { label: "Share", icon: <ShareIcon />, side: "top" as const },
          { label: "Archive", icon: <ArchiveIcon />, side: "bottom" as const },
          { label: "Delete for good", icon: <TrashIcon />, side: "right" as const },
        ].map((t) => (
          <Tooltip key={t.label}>
            <TooltipTrigger
              render={<Button size="icon" variant="outline" aria-label={t.label} />}
            >
              {t.icon}
            </TooltipTrigger>
            <TooltipContent side={t.side}>{t.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    ),
  },
  {
    name: "progress",
    title: "Progress",
    text: "A chunky bar whose fill overshoots a little before it settles. Pass null while the amount is unknown.",
    demo: (
      <div className="grid gap-4">
        <Progress value={72} aria-label="72 percent" />
        <Progress value={30} aria-label="30 percent" />
        <Progress value={null} aria-label="Loading" />
      </div>
    ),
  },
  {
    name: "card",
    title: "Card",
    text: "A raised surface with the same solid edge. It holds still, since it is not a control.",
    demo: (
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Sunday market</CardTitle>
          <CardDescription>Opens at 8, bring your own bag</CardDescription>
        </CardHeader>
      </Card>
    ),
  },
]

export function Reference() {
  return (
    <div className="divide-y-2 divide-border">
      {ITEMS.map((item) => (
        <section
          key={item.name}
          id={item.name}
          className="grid gap-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-14"
        >
          <div className="flex flex-col items-start gap-3">
            <h3 className="text-2xl font-extrabold">{item.title}</h3>
            <p className="text-muted-foreground">{item.text}</p>
            <CopyButton
              size="sm"
              variant="outline"
              text={`npx shadcn@latest add ${REPO}/${item.name}`}
            >
              Copy install command
            </CopyButton>
          </div>
          <div className="min-w-0 self-center">{item.demo}</div>
        </section>
      ))}
    </div>
  )
}
