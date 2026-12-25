"use client"

import * as React from "react"
import { EllipsisIcon } from "lucide-react"

import { Button } from "@/registry/squish/ui/button"
import { Checkbox } from "@/registry/squish/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/squish/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/squish/ui/table"

const members = [
  { name: "Cleo", role: "Owner", joined: "12 March" },
  { name: "Bruno", role: "Editor", joined: "3 May" },
  { name: "Finn", role: "Viewer", joined: "28 June" },
]

export default function Example() {
  const [selected, setSelected] = React.useState(["Bruno"])
  const all = selected.length === members.length

  function select(name: string, on: boolean) {
    setSelected(on ? [...selected, name] : selected.filter((other) => other !== name))
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>
            <Checkbox
              aria-label="Select everyone"
              checked={all}
              indeterminate={selected.length > 0 && !all}
              onCheckedChange={(on) => setSelected(on ? members.map((m) => m.name) : [])}
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Joined</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => (
          <TableRow
            key={member.name}
            data-state={selected.includes(member.name) ? "selected" : undefined}
          >
            <TableCell>
              <Checkbox
                aria-label={`Select ${member.name}`}
                checked={selected.includes(member.name)}
                onCheckedChange={(on) => select(member.name, on)}
              />
            </TableCell>
            <TableCell className="font-bold">{member.name}</TableCell>
            <TableCell>{member.role}</TableCell>
            <TableCell>{member.joined}</TableCell>
            <TableCell className="text-right">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      size="icon-sm"
                      variant="ghost"
                      aria-label={`Actions for ${member.name}`}
                    />
                  }
                >
                  <EllipsisIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Change role</DropdownMenuItem>
                  <DropdownMenuItem variant="destructive">Remove</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
