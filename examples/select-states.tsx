import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/squish/ui/select"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-5">
      <Select>
        <SelectTrigger size="sm" aria-label="Small" className="w-36">
          <SelectValue placeholder="Small" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="One">One</SelectItem>
          <SelectItem value="Two">Two</SelectItem>
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger aria-invalid aria-label="Invalid" className="w-40">
          <SelectValue placeholder="Required" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="One">One</SelectItem>
          <SelectItem value="Two">Two</SelectItem>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger aria-label="Disabled" className="w-40">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
      </Select>
    </div>
  )
}
