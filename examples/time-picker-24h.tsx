import { TimePicker } from "@/registry/squish/ui/time-picker"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-6">
      <TimePicker
        locale="id"
        placeholder="Pilih jam"
        doneLabel="Selesai"
        hourLabel="Jam"
        minuteLabel="Menit"
        aria-label="Jam pengingat"
      />
      <TimePicker locale="en-GB" minuteStep={15} defaultValue="16:45" aria-label="Tea time" />
      <TimePicker disabled aria-label="Closing time" />
    </div>
  )
}
