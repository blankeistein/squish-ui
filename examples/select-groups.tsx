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

export default function Example() {
  return (
    <Select defaultValue="Hazelnut">
      <SelectTrigger aria-label="Syrup" className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Classic</SelectLabel>
          <SelectItem value="Vanilla">Vanilla</SelectItem>
          <SelectItem value="Hazelnut">Hazelnut</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Fruity</SelectLabel>
          <SelectItem value="Mango">Mango</SelectItem>
          <SelectItem value="Peach" disabled>
            Peach
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
