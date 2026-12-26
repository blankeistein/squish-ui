import assert from "node:assert/strict"
import test from "node:test"

import { SEARCH, searchScore } from "../lib/search"

const search = (typed: string) =>
  SEARCH.map((entry) => ({ title: entry.title, score: searchScore(entry, typed) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ title }) => title)

test("finds every entry by its own title first", () => {
  for (const { title } of SEARCH) assert.equal(search(title)[0], title)
})

test("finds things however you write or call them", () => {
  for (const [typed, title] of [
    ["datepicker", "Date Picker"],
    ["date-picker", "Date Picker"],
    ["DATE pick", "Date Picker"],
    ["picker date", "Date Picker"],
    ["modal", "Dialog"],
    ["snackbar", "Toast"],
    ["dropdown", "Dropdown Menu"],
    ["bottom sheet", "Drawer"],
    ["faq", "Accordion"],
    ["rtl", "Direction"],
    ["dark mode", "Theming"],
    ["install", "Installation"],
    ["quiz", "Quiz example"],
  ] as const) {
    assert.ok(search(typed).slice(0, 3).includes(title), `${typed}: ${search(typed).slice(0, 5)}`)
  }
})

test("knows Indonesian too", () => {
  for (const [typed, title] of [
    ["tombol", "Button"],
    ["kalender", "Calendar"],
    ["kartu", "Card"],
    ["centang", "Checkbox"],
    ["tanggal", "Date Picker"],
    ["grafik", "Chart"],
    ["tabel", "Table"],
    ["pilih tanggal", "Date Picker"],
    ["foto profil", "Avatar"],
    ["konfirmasi", "Alert Dialog"],
    ["notifikasi", "Toast"],
    ["sakelar", "Switch"],
    ["pilih", "Select"],
    ["obrolan", "Chat example"],
    ["mode gelap", "Theming"],
    ["pasang", "Installation"],
    ["kuis", "Quiz example"],
  ] as const) {
    assert.ok(search(typed).slice(0, 2).includes(title), `${typed}: ${search(typed).slice(0, 5)}`)
  }
})

test("puts the most common meaning first", () => {
  assert.equal(search("modal")[0], "Dialog")
  assert.equal(search("notification")[0], "Toast")
  assert.equal(search("tabel")[0], "Table")
})

test("forgives a typing mistake", () => {
  for (const [typed, title] of [
    ["buton", "Button"],
    ["dilaog", "Dialog"],
    ["calender", "Calendar"],
    ["acordion", "Accordion"],
    ["tooltop", "Tooltip"],
  ] as const) {
    assert.ok(search(typed).slice(0, 3).includes(title), `${typed}: ${search(typed)}`)
  }
})

test("stays quiet when nothing fits", () => {
  for (const typed of ["xyzzy", "button xyzzy", "???"]) assert.deepEqual(search(typed), [])
  assert.equal(search(" ").length, SEARCH.length)
  // Letters that happen to be in the right order are not a match.
  assert.ok(!search("tab").includes("Date Picker"))
  assert.equal(new Set(SEARCH.map(({ href }) => href)).size, SEARCH.length)
})
