"use client"

import * as React from "react"
import { ArrowRightIcon, MapPinIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/squish/ui/card"
import { DirectionProvider } from "@/registry/squish/ui/direction"
import { Field, FieldLabel } from "@/registry/squish/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/registry/squish/ui/input-group"
import { Slider } from "@/registry/squish/ui/slider"
import { Switch } from "@/registry/squish/ui/switch"
import { ToggleGroup, ToggleGroupItem } from "@/registry/squish/ui/toggle-group"

const texts = {
  en: {
    dir: "ltr",
    title: "Plan a trip",
    description: "We will find a place nearby.",
    place: "Where to",
    placeholder: "City or park",
    distance: "Distance",
    dogs: "Dogs welcome",
    search: "Search",
  },
  ar: {
    dir: "rtl",
    title: "خطط لرحلة",
    description: "سنجد لك مكانًا قريبًا.",
    place: "إلى أين",
    placeholder: "مدينة أو حديقة",
    distance: "المسافة",
    dogs: "الكلاب مرحب بها",
    search: "بحث",
  },
  he: {
    dir: "rtl",
    title: "תכנון טיול",
    description: "נמצא לך מקום קרוב.",
    place: "לאן",
    placeholder: "עיר או פארק",
    distance: "מרחק",
    dogs: "כלבים מוזמנים",
    search: "חיפוש",
  },
} as const

type Language = keyof typeof texts

export default function Example() {
  const [language, setLanguage] = React.useState<Language>("ar")
  const text = texts[language]
  const id = React.useId()

  return (
    <div className="grid w-full max-w-sm justify-items-center gap-6">
      <ToggleGroup
        aria-label="Language"
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next as Language)}
      >
        <ToggleGroupItem value="en">English</ToggleGroupItem>
        <ToggleGroupItem value="ar" lang="ar">العربية</ToggleGroupItem>
        <ToggleGroupItem value="he" lang="he">עברית</ToggleGroupItem>
      </ToggleGroup>
      <DirectionProvider direction={text.dir}>
        <Card dir={text.dir} lang={language} className="w-full">
          <CardHeader>
            <CardTitle>{text.title}</CardTitle>
            <CardDescription>{text.description}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            <Field>
              <FieldLabel htmlFor={`${id}-place`}>{text.place}</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <MapPinIcon />
                </InputGroupAddon>
                <InputGroupInput id={`${id}-place`} placeholder={text.placeholder} />
              </InputGroup>
            </Field>
            <div className="grid gap-1">
              <span className="text-sm font-bold">{text.distance}</span>
              <Slider defaultValue={35} aria-label={text.distance} />
            </div>
            <label className="flex items-center justify-between font-bold">
              {text.dogs}
              <Switch defaultChecked />
            </label>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              {text.search} <ArrowRightIcon className="rtl:rotate-180" />
            </Button>
          </CardFooter>
        </Card>
      </DirectionProvider>
    </div>
  )
}
