"use client"

import { id } from "react-day-picker/locale"

import { DatePicker } from "@/registry/squish/ui/date-picker"
import { Field, FieldLabel } from "@/registry/squish/ui/field"

export default function Example() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="berangkat">Tanggal berangkat</FieldLabel>
      <DatePicker
        id="berangkat"
        locale={id}
        placeholder="Pilih tanggal"
        doneLabel="Selesai"
        defaultValue={new Date(2027, 7, 17)}
      />
    </Field>
  )
}
