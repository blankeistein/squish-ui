import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/registry/squish/ui/native-select"

const shelves = {
  Fruit: ["Apples", "Pears", "Plums"],
  Vegetables: ["Beans", "Leeks", "Peas"],
}

export default function Example() {
  return (
    <NativeSelect aria-label="Shelf" defaultValue="Pears">
      {Object.entries(shelves).map(([name, items]) => (
        <NativeSelectOptGroup key={name} label={name}>
          {items.map((item) => (
            <NativeSelectOption key={item} value={item}>
              {item}
            </NativeSelectOption>
          ))}
        </NativeSelectOptGroup>
      ))}
    </NativeSelect>
  )
}
