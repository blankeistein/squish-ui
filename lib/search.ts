import { BLOCKS } from "./blocks"
import { COMPONENTS, type ComponentName } from "./components"

/**
 * What people may call a component when they do not know our name for it, with the
 * most common name first.
 */
const ALSO: Partial<Record<ComponentName, string>> = {
  accordion: "faq questions expand",
  alert: "banner callout notice warning error",
  "alert-dialog": "confirm confirmation modal",
  attachment: "upload file image",
  "audio-player": "sound music podcast media play pause",
  avatar: "profile picture user photo",
  badge: "tag chip pill status",
  breadcrumb: "path",
  bubble: "chat message",
  "button-group": "split button",
  card: "panel box tile",
  carousel: "slider slideshow gallery swiper",
  chart: "graph bar line pie donut",
  checkbox: "tick check",
  "code-block": "snippet syntax highlight",
  collapsible: "expand show more disclosure",
  "color-picker": "colour hex hue eyedropper swatch",
  combobox: "autocomplete typeahead search select multiselect tags",
  command: "palette search cmdk spotlight",
  confetti: "celebrate party celebration fireworks",
  "context-menu": "right click long press",
  "data-table": "datagrid sort filter",
  "date-picker": "calendar day range",
  dialog: "modal popup lightbox",
  direction: "rtl right to left",
  drawer: "bottom sheet",
  "dropdown-menu": "actions options kebab",
  empty: "no results placeholder",
  field: "form label error validation",
  "file-upload": "dropzone drag drop attachment browse",
  "hover-card": "preview",
  input: "text field textbox form",
  "input-group": "search field icon prefix suffix",
  "input-otp": "pin code verification one time password",
  item: "list row",
  kbd: "keyboard shortcut key",
  leaderboard: "ranking scores podium league gamification",
  "lesson-path": "levels map roadmap course journey skill tree duolingo gamification",
  "message-scroller": "chat list",
  "native-select": "dropdown",
  "navigation-menu": "navbar header mega menu",
  "number-field": "stepper quantity counter increment decrement spinbutton amount",
  popover: "popup",
  progress: "loading bar",
  "progress-ring": "circular circle radial gauge goal activity",
  questionnaire: "survey onboarding wizard steps quiz",
  "radio-card": "choice options plan",
  "radio-group": "radio button choice",
  rating: "stars review score feedback hearts",
  resizable: "split pane splitter",
  "reward-chest": "treasure gift prize loot gamification",
  "scroll-area": "scrollbar",
  select: "dropdown picker listbox",
  separator: "divider line",
  sheet: "side panel offcanvas",
  sidebar: "navigation drawer menu",
  skeleton: "loading placeholder shimmer",
  slider: "range",
  sonner: "toast notification",
  "sortable-list": "drag drop reorder dnd rearrange",
  spinner: "loading loader",
  stepper: "wizard steps timeline checkout onboarding",
  streak: "flame fire days habit gamification",
  switch: "toggle on off",
  table: "grid rows",
  tabs: "segmented control",
  textarea: "multiline text field",
  "time-picker": "clock hour minute alarm",
  toast: "notification snackbar message",
  toggle: "button on off pressed",
  "toggle-group": "segmented control toolbar",
  tooltip: "hint",
  tour: "onboarding walkthrough guide spotlight coach mark",
  trace: "steps timeline",
  typography: "heading text prose font",
}

/** The same in Indonesian. */
const INDONESIAN: Record<ComponentName, string> = {
  accordion: "lipat buka tutup pertanyaan tanya jawab",
  alert: "peringatan pemberitahuan pesan kesalahan",
  "alert-dialog": "konfirmasi yakin hapus persetujuan",
  "aspect-ratio": "rasio ukuran gambar video",
  attachment: "lampiran berkas unggah foto",
  "audio-player": "pemutar suara musik lagu putar",
  avatar: "foto profil pengguna wajah",
  badge: "lencana label tanda status",
  breadcrumb: "jejak lokasi halaman",
  bubble: "gelembung balon obrolan percakapan",
  button: "tombol tekan klik",
  "button-group": "grup kelompok tombol",
  calendar: "kalender tanggal bulan hari",
  card: "kartu kotak panel",
  carousel: "geser galeri gambar korsel",
  chart: "grafik diagram bagan statistik",
  checkbox: "centang kotak pilihan",
  "code-block": "kode program salin",
  collapsible: "lipat buka tutup sembunyikan",
  "color-picker": "warna pilih pipet",
  combobox: "pencarian cari pilih daftar",
  command: "perintah pencarian cari",
  confetti: "konfeti rayakan perayaan pesta",
  "context-menu": "klik kanan menu",
  "data-table": "data tabel urutkan saring",
  "date-picker": "tanggal pilih kalender",
  dialog: "jendela dialog muncul",
  direction: "arah kanan kiri arab",
  drawer: "laci panel bawah geser",
  "dropdown-menu": "menu pilihan tarik turun",
  empty: "kosong tidak ada data",
  field: "kolom isian formulir label kesalahan",
  "file-upload": "unggah berkas dokumen lampirkan seret foto",
  "hover-card": "pratinjau kartu arahkan",
  input: "isian masukan kolom teks formulir",
  "input-group": "grup isian ikon pencarian",
  "input-otp": "kode verifikasi sandi pin",
  item: "baris daftar",
  kbd: "pintasan papan tombol keyboard",
  label: "nama keterangan formulir",
  leaderboard: "papan peringkat skor juara klasemen",
  "lesson-path": "jalur pelajaran level peta belajar",
  marker: "penanda pembatas tanggal obrolan",
  menubar: "bilah menu",
  message: "pesan obrolan percakapan",
  "message-scroller": "gulir pesan obrolan",
  "native-select": "pilihan pilih bawaan hp",
  "navigation-menu": "navigasi menu situs",
  "number-field": "angka jumlah tambah kurang stepper",
  pagination: "halaman nomor berikutnya sebelumnya",
  popover: "munculan kartu kecil",
  progress: "kemajuan proses persen bilah",
  "progress-ring": "lingkaran kemajuan target cincin",
  questionnaire: "kuesioner survei kuis pertanyaan",
  "radio-card": "pilihan kartu pilih satu",
  "radio-group": "pilihan pilih satu",
  rating: "bintang penilaian ulasan nilai peringkat",
  resizable: "ukuran ubah panel geser",
  "reward-chest": "hadiah peti harta karun kejutan",
  "scroll-area": "gulir area",
  select: "pilih pilihan daftar",
  separator: "pemisah garis pembatas",
  sheet: "lembar panel samping",
  sidebar: "samping bilah menu navigasi",
  skeleton: "kerangka memuat tunggu",
  slider: "geser penggeser rentang volume",
  sonner: "notifikasi pemberitahuan",
  "sortable-list": "urutkan seret susun daftar",
  spinner: "memuat tunggu putar",
  stepper: "langkah tahap proses pendaftaran",
  streak: "api beruntun harian rekor hari",
  switch: "sakelar saklar nyala mati hidup",
  table: "tabel baris kolom",
  tabs: "tab pindah bagian",
  textarea: "paragraf area teks panjang isian",
  "time-picker": "jam waktu menit alarm pilih",
  toast: "notifikasi pemberitahuan pesan singkat",
  toggle: "sakelar nyala mati aktif",
  "toggle-group": "grup pilihan tombol aktif",
  tooltip: "petunjuk keterangan bantuan",
  tour: "tur panduan pengenalan petunjuk",
  trace: "langkah tahapan proses",
  typography: "tulisan huruf judul teks tipografi",
}

const BLOCKS_INDONESIAN: Record<(typeof BLOCKS)[number]["name"], string> = {
  dashboard: "dasbor toko roti pesanan penjualan",
  quiz: "kuis pertanyaan belajar",
  chat: "obrolan percakapan pesan",
}

export type SearchEntry = {
  kind: "Pages" | "Examples" | "Components"
  title: string
  href: string
  summary: string
  /** Other names, one text for each language. They are not shown. */
  also: string[]
}

export const SEARCH_KINDS = ["Pages", "Examples", "Components"] as const

export const SEARCH: SearchEntry[] = [
  { kind: "Pages", title: "Installation", href: "/docs", summary: "Add Squish UI to your project.", also: ["install setup start get started introduction docs cli shadcn update", "pasang instalasi mulai cara memasang dokumentasi perbarui"] },
  { kind: "Pages", title: "Theming", href: "/docs/theming", summary: "Your own colours, depth and roundness.", also: ["colours colors palette dark mode css variables tokens radius secondary seed", "tema warna kedua sekunder mode gelap terang"] },
  { kind: "Pages", title: "All components", href: "/docs/components", summary: "Everything on one page.", also: ["list overview", "semua komponen daftar"] },
  { kind: "Pages", title: "Playground", href: "/", summary: "Make a theme from one colour.", also: ["home palette generator seed colours colors", "beranda coba warna tema"] },
  { kind: "Pages", title: "All examples", href: "/examples", summary: "Whole pages to build on.", also: ["blocks templates", "contoh semua templat halaman"] },
  ...BLOCKS.map(({ name, title, summary }) => ({
    kind: "Examples" as const,
    title: `${title} example`,
    href: `/examples/${name}`,
    summary,
    also: ["block page template", `${BLOCKS_INDONESIAN[name]} contoh halaman`],
  })),
  ...COMPONENTS.map(({ name, title, group, summary }) => ({
    kind: "Components" as const,
    title,
    href: `/docs/components/${name}`,
    summary,
    also: [`${ALSO[name] ?? ""} ${group}`, INDONESIAN[name]],
  })),
]

const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []

/** Whether `a` becomes `b` with one letter changed, added, left out or swapped. */
function almost(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  let start = 0
  while (start < a.length && a[start] === b[start]) start++
  let end = 0
  while (end < Math.min(a.length, b.length) - start && a.at(-1 - end) === b.at(-1 - end)) end++
  const left = a.slice(start, a.length - end)
  const right = b.slice(start, b.length - end)
  return (
    (left.length <= 1 && right.length <= 1) ||
    (left.length === 2 && left === right[1] + right[0])
  )
}

/**
 * How well something fits what was typed, from 0 to 1. Every word that was typed
 * has to fit somewhere, and a title counts for more than the rest.
 */
export function searchScore(entry: SearchEntry, typed: string): number {
  const wanted = words(typed)
  if (!wanted.length) return typed.trim() ? 0 : 1
  const title = words(entry.title)
  const joined = title.join("")
  const query = wanted.join("")
  // "datepicker" and "date-picker" are both the Date Picker.
  if (joined === query) return 1
  if (joined.startsWith(query)) return 0.9

  const names = entry.also.map(words)
  const also = names.flat()
  const summary = words(entry.summary)
  const fit = (word: string): number => {
    const starts = (all: string[]) => all.some((other) => other.startsWith(word))
    if (title.includes(word)) return 0.8
    if (starts(title)) return 0.7
    if (names.some(([first]) => first === word)) return 0.6
    if (also.includes(word)) return 0.5
    if (starts(also)) return 0.4
    if (starts(summary)) return 0.2
    // You may still be typing, so it can be the start of a word too.
    const typo = title.some((other) =>
      [0, 1].some((more) => almost(word, other.slice(0, word.length + more)))
    )
    return word.length > 3 && typo ? 0.1 : 0
  }
  const scores = wanted.map(fit)
  if (scores.includes(0)) return 0
  return scores.reduce((sum, score) => sum + score) / scores.length
}
