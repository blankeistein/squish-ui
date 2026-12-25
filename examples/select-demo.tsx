import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/squish/ui/select"

const cities = [
  { value: "lisbon", label: "Lisbon" },
  { value: "kyoto", label: "Kyoto" },
  { value: "oslo", label: "Oslo" },
]

export default function Example() {
  return (
    <Select items={cities}>
      <SelectTrigger aria-label="City" className="w-56">
        <SelectValue placeholder="Pick a city" />
      </SelectTrigger>
      <SelectContent>
        {cities.map((city) => (
          <SelectItem key={city.value} value={city.value}>
            {city.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
