# implementation.md — Birthday Website: Source of Truth Implementasi

> Dokumen ini adalah panduan teknis implementasi untuk AI yang akan membangun project Birthday Website.
> Ikuti seluruh dokumen ini secara berurutan. Jangan mengambil keputusan desain atau arsitektur di luar yang tertulis di sini.

---

## 1. Ringkasan Project

**Birthday Website** adalah sebuah website ucapan ulang tahun digital berbentuk *memory book* yang bersifat personal dan elegan. Website ini ditujukan untuk dibuka melalui smartphone dan memberikan pengalaman immersive seperti membuka buku kenangan digital.

| Atribut | Detail |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict, tanpa `any`) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icon | Lucide React |
| Font | next/font/google (Playfair Display, Poppins, Cormorant Garamond) |
| Image | Next Image |
| Target device | Mobile-first (390–430px), Desktop sebagai tampilan diperlebar |
| Deploy target | Vercel |

---

## 2. Daftar Task Implementasi (Berurutan)

Jalankan seluruh task berikut secara berurutan. Jangan melompati atau mengerjakan secara paralel.

### Phase 1 — Setup & Foundation
- [x] **T01** — Inisialisasi project Next.js 15 dengan TypeScript dan Tailwind CSS
- [x] **T02** — Install dependency tambahan: `framer-motion`, `lucide-react`
- [x] **T03** — Konfigurasi `next.config.ts` (image domains, strict mode)
- [x] **T04** — Definisi Design System di `globals.css` (CSS variables: warna, radius, shadow)
- [x] **T05** — Konfigurasi font via `next/font/google` di `layout.tsx`
- [x] **T06** — Konfigurasi theme dan extend colors/font di globals.css (Tailwind v4)
- [x] **T07** — Buat definisi tipe di `types/gallery.ts`
- [x] **T08** — Buat helper/data di `lib/gallery.ts`

*Catatan Selesai (Phase 1):*
- Proyek Next.js 15 berhasil diinisialisasi menggunakan App Router, TypeScript, dan Tailwind CSS v4.
- Dependency tambahan `framer-motion` dan `lucide-react` berhasil dipasang.
- Strict mode diaktifkan di `next.config.ts`.
- Design tokens, CSS variables, dan theme extension dikonfigurasi di `app/globals.css`.
- Google Fonts (`Playfair Display`, `Poppins`, `Cormorant Garamond`) berhasil dimuat di `app/layout.tsx`.
- Struktur folder (`components/`, `hooks/`, `public/images/gallery/`, `public/music/`) telah dibuat.
- Definisi tipe `GalleryImage` dan helper `galleryImages` berhasil diimplementasikan.


### Phase 2 — Hooks
- [x] **T09** — Buat `hooks/useAudio.ts`
- [x] **T10** — Buat `hooks/useScroll.ts`

*Catatan Selesai (Phase 2):*
- Hook `useAudio.ts` diimplementasikan dengan memanfaatkan `useRef` agar pemuatan `HTMLAudioElement` aman di sisi client (bebas SSR/hydration error), lengkap dengan controller `play`, `pause`, `toggle`, dan sinkronisasi state `isPlaying`.
- Hook `useScroll.ts` diimplementasikan membungkus API `IntersectionObserver` bawaan browser secara modular untuk mendeteksi elemen saat melintasi viewport browser.

### Phase 3 — Utility Components (tanpa state kompleks)
- [x] **T11** — Buat `components/FloatingParticles.tsx`
- [x] **T12** — Buat `components/ScrollIndicator.tsx`
- [x] **T13** — Buat `components/Confetti.tsx`

*Catatan Selesai (Phase 3):*
- Komponen `FloatingParticles.tsx` dirancang dengan inisialisasi partikel acak di dalam `useEffect` (aman dari hydration error) dan dianimasikan secara infinit menggunakan Framer Motion.
- Komponen `ScrollIndicator.tsx` mengimplementasikan scroll listener yang menghilangkan indikator scroll bounce (menggunakan chevron Lucide React) setelah scroll melewati 100px.
- Komponen `Confetti.tsx` memicu efek confetti jatuh murni dengan Framer Motion + CSS saat prop `trigger` diset ke `true`, dan otomatis dibersihkan setelah ±4.5 detik untuk menjaga alokasi memori.

### Phase 4 — Core Components (berurutan sesuai section)
- [x] **T14** — Buat `components/LoadingScreen.tsx`
- [x] **T15** — Buat `components/Hero.tsx`
- [x] **T16** — Buat `components/MusicPlayer.tsx`

*Catatan Selesai (Phase 4A):*
- Komponen `LoadingScreen.tsx` dirancang untuk memblokir layar dengan background primary warna warm, menampilkan teks animasi "Preparing your surprise...", dan fade-out otomatis setelah 1.2 detik sebelum memicu event `onComplete`.
- Komponen `Hero.tsx` memanfaatkan `FloatingParticles` dan `ScrollIndicator`. Mengimplementasikan transisi tombol "Open" dengan fullscreen white overlay fade-in/out sebelum memicu event `onOpen` ke halaman utama.
- Komponen `MusicPlayer.tsx` dipasang di kanan bawah, memutar musik secara otomatis setelah tombol "Open" ditekan dengan melacak state audio dari hook `useAudio`.
- [x] **T17** — Buat `components/Intro.tsx`
- [x] **T18** — Buat `components/Gallery.tsx`
- [x] **T19** — Buat `components/GalleryModal.tsx`

*Catatan Selesai (Phase 4B):*
- Komponen `Intro.tsx` diimplementasikan untuk menampilkan kartu sapaan ucapan selamat ulang tahun berukuran besar dengan gambar sampul (`cover.jpg`) ber-radius 30px, shadow lembut, serta teks yang dianimasikan menggunakan motion variants + `useScroll` hook saat memasuki viewport.
- Komponen `Gallery.tsx` menyajikan daftar foto kenangan menggunakan responsive CSS columns layout (masonry 2 kolom di mobile) tanpa memotong aspect ratio foto asli, lengkap dengan animasi scroll-triggered per item.
- Komponen `GalleryModal.tsx` terintegrasi dengan `AnimatePresence` untuk menampilkan lightbox overlay gelap semi-transparan dengan efek backdrop blur (`backdrop-blur-md`) dan animasi zoom-in/out saat dibuka/ditutup.
- [x] **T20** — Buat `components/Quote.tsx`
- [x] **T21** — Buat `components/Footer.tsx`

*Catatan Selesai (Phase 4C):*
- Komponen `Quote.tsx` menyajikan card putih dengan shadow lembut (`shadow-soft`) dan border-radius besar (`rounded-[30px]`). Teks kutipan di dalamnya diformat dengan font `Cormorant Garamond` (font-quote) dan dianimasikan secara halus (fade-scale) menggunakan hook `useScroll` saat memasuki viewport.
- Komponen `Footer.tsx` diimplementasikan dengan background putih, menampilkan teks sapaan penutup "Thank You" dan "Happy Birthday, Gug ✨". Menggunakan `useScroll` hook untuk mendeteksi kapan footer masuk viewport dan memicu efek `Confetti` satu kali selama ±4.5 detik.

### Phase 5 — Assembly
- [x] **T22** — Buat `app/layout.tsx` (font, metadata, global wrapper)
- [x] **T23** — Buat `app/page.tsx` (susun seluruh section, kelola state LoadingScreen)
- [x] **T24** — Buat `app/globals.css` (design tokens, base styles)

*Catatan Selesai (Phase 5):*
- Proyek telah diassembling secara terintegrasi di `app/page.tsx`. Mengelola status loading (`isLoading`) dan pembukaan ucapan (`isOpened`).
- Alur web diatur sedemikian rupa sehingga `LoadingScreen` tampil pertama kali selama 1.2 detik, lalu melepas tampilan `Hero` section.
- Saat tombol "Open" diklik, sistem memicu animasi layar putih penuh, memicu inisiasi putar audio dari `MusicPlayer` saat me-mount komponen tersebut, dan menggulirkan viewport ke section `#intro` secara smooth scroll otomatis.
- File global `globals.css` dan `layout.tsx` diselaraskan agar font custom, warna aesthetic, bayangan halus, dan fungsionalitas rendering client berjalan mulus.

### Phase 6 — Assets
- [x] **T25** — Tempatkan `public/music/happy-birthday.mp3`
- [x] **T26** — Tempatkan `public/images/cover.jpg` dan `public/images/profile.jpg`
- [x] **T27** — Tempatkan foto gallery di `public/images/gallery/` (1.jpg, 2.jpg, dst.)

*Catatan Selesai (Phase 6):*
- Lagu ulang tahun `happy-birthday.mp3` berhasil ditempatkan di `public/music/`.
- Gambar sampul `cover.jpg` telah diletakkan di `public/images/`.
- Foto galeri (1.jpg, 2.jpg, 3.jpg, 4.jpg) telah diletakkan di `public/images/gallery/` dan dihubungkan secara akurat ke dalam `lib/gallery.ts` sehingga tidak ada broken image link.

### Phase 7 — QA & Polish
- [x] **T28** — Audit mobile responsiveness (390px–430px)
- [x] **T29** — Audit console: tidak ada error, warning, hydration error
- [x] **T30** — Audit performa: lazy loading, Next Image, layout shift
- [x] **T31** — Final review acceptance criteria

*Catatan Selesai (Phase 7):*
- Audit Mobile UX: Meningkatkan ukuran touch target tombol close pada `GalleryModal.tsx` menjadi 44px (w-11 h-11) demi kenyamanan sentuhan jari mobile. Menambahkan penanganan safe-area iOS (iPhone) pada floating `MusicPlayer.tsx` dengan margin bottom dan right dinamis menggunakan `env(safe-area-inset-...)`.
- Audit Performance & Accessibility: Memastikan seluruh aset gambar memanfaatkan komponen Next.js `Image` dengan properti `sizes` yang optimal untuk layout masonry, tanpa layout shift (CLS), memiliki tag `alt` deskriptif di semua gambar, serta `aria-label` yang ramah pembaca layar (screen-readers).
- Audit Code Quality & Validasi: Menghapus import yang tidak digunakan, membersihkan dead-code, memvalidasi build menggunakan `npm run build` yang sukses 100% tanpa type-error maupun warning dari ESLint, serta meluruskan fungsionalitas putar musik eksklusif pasca-Open yang aman dari kebocoran memori.

---

## 3. Dependency yang Diperlukan

### Production Dependencies
```
next@15
react
react-dom
typescript
framer-motion
lucide-react
```

### Dev Dependencies
```
@types/node
@types/react
@types/react-dom
tailwindcss
postcss
autoprefixer
eslint
eslint-config-next
```

### Font (via next/font/google — tidak perlu install manual)
- `Playfair_Display` — heading
- `Poppins` — body
- `Cormorant_Garamond` — quote

---

## 4. Urutan Implementasi Setiap Component

### 4.1 `types/gallery.ts`
- Definisikan tipe `GalleryImage`: `{ id: number; src: string; alt: string; width?: number; height?: number }`
- Ekspor tipe ini untuk digunakan di `Gallery`, `GalleryModal`, dan `lib/gallery.ts`

### 4.2 `lib/gallery.ts`
- Ekspor array `galleryImages: GalleryImage[]`
- Isi array dengan path menuju `public/images/gallery/1.jpg` hingga batas jumlah foto tersedia
- Maksimum mendukung 50 gambar

### 4.3 `hooks/useAudio.ts`
- Mengelola instance `HTMLAudioElement` via `useRef`
- Ekspor: `isPlaying: boolean`, `toggle(): void`
- Audio source: `/music/happy-birthday.mp3`
- Gunakan `useEffect` untuk cleanup saat unmount
- Tidak ada autoplay — audio hanya diputar setelah `play()` dipanggil secara eksplisit

### 4.4 `hooks/useScroll.ts`
- Menggunakan `IntersectionObserver` atau Framer Motion `useInView`
- Ekspor: `ref`, `isInView: boolean`
- Digunakan oleh component yang memerlukan trigger animasi saat masuk viewport

### 4.5 `components/FloatingParticles.tsx`
- Client Component (`"use client"`)
- Render sejumlah elemen kecil (titik/dot) dengan posisi acak
- Animasi: floating vertikal sangat lambat menggunakan Framer Motion `animate` + `transition: repeat: Infinity`
- Tidak memblokir interaksi user (pointer-events: none)

### 4.6 `components/ScrollIndicator.tsx`
- Client Component
- Indikator visual scroll ke bawah (icon chevron/arrow animasi bounce)
- Menggunakan Lucide React untuk icon
- Hilang setelah user scroll melewati Hero section

### 4.7 `components/Confetti.tsx`
- Client Component
- Render partikel warna-warni yang jatuh dari atas layar
- Dipicu secara eksternal (prop `trigger: boolean`)
- Berjalan selama ±4 detik lalu berhenti otomatis
- Implementasi murni menggunakan Framer Motion + CSS, tanpa library tambahan

### 4.8 `components/LoadingScreen.tsx`
- Client Component
- Tampil selama ±1 detik saat pertama kali website dibuka
- Menampilkan teks: `"Preparing your surprise..."`
- Full-screen overlay dengan background warna primary
- Animasi fade-out saat selesai
- Menggunakan `useEffect` + `setTimeout` untuk mengontrol durasi
- Memanggil callback `onComplete` setelah selesai

### 4.9 `components/Hero.tsx`
- Client Component
- Full viewport height (`min-h-screen`)
- Background: soft gradient (gunakan warna dari design system)
- Berisi: `FloatingParticles`, teks "Happy Birthday", nama "Gug", subtitle, tombol "Open"
- Semua elemen fade-in bertahap menggunakan Framer Motion `variants` + `staggerChildren`
- Tombol "Open":
  1. Trigger efek fade putih (white overlay animasi opacity 0 → 1 → 0)
  2. Panggil `onOpen()` callback — caller akan memulai audio dan scroll ke section berikutnya
- Berisi `ScrollIndicator` yang hilang saat scroll

### 4.10 `components/MusicPlayer.tsx`
- Client Component
- Floating button di pojok kanan bawah (fixed position)
- Menggunakan `useAudio` hook
- Tampilkan icon play/pause dari Lucide React sesuai state
- Desain: bulat, shadow lembut, warna dari design system

### 4.11 `components/Intro.tsx`
- Client Component (untuk animasi)
- Section 2: tampilkan `cover.jpg` dengan border-radius 30px dan shadow lembut
- Gunakan `next/image` (`Image`) dengan `width` dan `height` yang sesuai
- Di bawah foto: tampilkan seluruh teks ucapan (hardcode sesuai requirements)
- Animasi: fade-up pada setiap paragraf menggunakan Framer Motion `useInView`

### 4.12 `components/Gallery.tsx`
- Client Component
- Masonry layout responsive (2 kolom pada mobile)
- Sumber data: `galleryImages` dari `lib/gallery.ts`
- Setiap gambar menggunakan `next/image` dengan `fill` atau dimensi eksplisit
- Jangan crop gambar — pertahankan aspect ratio asli
- Animasi scroll-triggered fade/scale pada setiap item
- Klik item → buka `GalleryModal`
- Lazy load: gambar di luar viewport tidak di-load hingga discroll

### 4.13 `components/GalleryModal.tsx`
- Client Component
- Menerima prop: `image: GalleryImage | null`, `onClose(): void`
- Tampil sebagai overlay fullscreen
- Background: blur (`backdrop-filter: blur`) + gelap semi-transparan
- Animasi: zoom-in saat buka, zoom-out saat tutup (Framer Motion `AnimatePresence`)
- Tutup modal: klik di luar gambar atau tombol close (icon X dari Lucide React)
- Gambar ditampilkan menggunakan `next/image`

### 4.14 `components/Quote.tsx`
- Bisa Server Component (tidak ada interaktivitas)
- Card putih dengan shadow lembut dan border-radius besar
- Teks quote menggunakan font Cormorant Garamond
- Animasi fade saat masuk viewport (jika butuh animasi, jadikan Client Component dengan `useInView`)
- Teks quote sudah ditentukan: `"Never stop smiling because your smile makes the world a little brighter."`

### 4.15 `components/Footer.tsx`
- Client Component (untuk trigger confetti dan deteksi viewport)
- Background putih
- Menampilkan: `"Thank You"` dan `"Happy Birthday, Gug"`
- Gunakan `useInView` — saat pertama kali terlihat, trigger `Confetti` selama ±4 detik
- Konfetti hanya berjalan sekali (gunakan `useRef` untuk flag)

### 4.16 `app/layout.tsx`
- Server Component
- Load font: Playfair Display, Poppins, Cormorant Garamond via `next/font/google`
- Terapkan font sebagai CSS variable ke `<html>`
- Set metadata: title dan description
- Import `globals.css`

### 4.17 `app/page.tsx`
- Client Component (karena mengelola state loading dan interaksi Hero)
- State: `isLoading: boolean` (default `true`) — kontrol LoadingScreen
- State: `isOpened: boolean` (default `false`) — kontrol apakah tombol Open sudah ditekan
- Susun komponen secara berurutan:
  1. `LoadingScreen` (render kondisional selama `isLoading === true`)
  2. `Hero` (terima `onOpen` callback)
  3. `Intro`
  4. `Gallery`
  5. `Quote`
  6. `Footer`
  7. `MusicPlayer` (selalu visible setelah `isOpened === true`)
- Saat `onOpen` dipanggil dari Hero: set `isOpened = true`, trigger audio play, scroll ke section Intro

---

## 5. Hubungan Antar Component

```
app/layout.tsx
└── app/page.tsx (Client)
    ├── LoadingScreen        → onComplete → set isLoading = false
    ├── Hero                 → onOpen → set isOpened = true, play audio, scroll
    │   ├── FloatingParticles
    │   └── ScrollIndicator
    ├── Intro
    ├── Gallery
    │   └── GalleryModal    → dikontrol state di Gallery
    ├── Quote
    ├── Footer
    │   └── Confetti        → ditrigger saat Footer masuk viewport
    └── MusicPlayer         → dikontrol useAudio hook
```

### Alur Data & Event Penting

| Event | Sumber | Target | Aksi |
|---|---|---|---|
| Website dibuka | Browser | `page.tsx` | Tampilkan `LoadingScreen` |
| Loading selesai (~1s) | `LoadingScreen` | `page.tsx` | Set `isLoading = false`, tampilkan Hero |
| Tombol "Open" diklik | `Hero` | `page.tsx` | Play audio, set `isOpened = true`, smooth scroll ke Intro |
| Scroll ke foto gallery | `Gallery` | `GalleryModal` | Buka modal dengan data foto yang dipilih |
| Footer masuk viewport | `Footer` | `Confetti` | Trigger confetti 1x selama ~4 detik |
| Floating button diklik | `MusicPlayer` | `useAudio` | Toggle play/pause audio |

---

## 6. Checklist Implementasi

### Setup
- [x] Next.js 15 App Router berhasil diinisialisasi
- [x] TypeScript dikonfigurasi tanpa error
- [x] Tailwind CSS berjalan
- [x] Framer Motion ter-install
- [x] Lucide React ter-install
- [x] Font dari next/font/google terdefinisi dan ter-apply
- [x] Design tokens (warna, typography) terdefinisi di Tailwind config / CSS variables

### Components
- [ ] `LoadingScreen` tampil ~1 detik lalu menghilang dengan fade
- [ ] `Hero` tampil full-screen dengan semua elemen dan animasi stagger
- [ ] `FloatingParticles` bergerak halus di background Hero
- [ ] `ScrollIndicator` tampil di Hero dan hilang saat scroll
- [ ] Tombol "Open" memicu: fade putih + audio + scroll ke Intro
- [ ] `MusicPlayer` muncul setelah tombol "Open" ditekan (bukan saat load awal)
- [ ] `MusicPlayer` toggle play/pause berfungsi
- [ ] `Intro` menampilkan `cover.jpg` dengan styling benar
- [ ] Semua teks di `Intro` tampil dengan animasi fade-up
- [ ] `Gallery` menggunakan masonry layout 2 kolom
- [ ] `Gallery` mempertahankan aspect ratio foto
- [ ] `Gallery` animasi scroll-triggered berfungsi
- [ ] Klik foto membuka `GalleryModal`
- [ ] `GalleryModal` tampil dengan animasi zoom dan backdrop blur
- [ ] `GalleryModal` dapat ditutup
- [ ] `Quote` tampil dengan card styling yang benar dan font Cormorant Garamond
- [ ] `Footer` tampil dengan text yang benar
- [ ] `Confetti` berjalan saat Footer masuk viewport (hanya 1x, ~4 detik)

### Arsitektur
- [ ] Semua component yang butuh state/animasi ditandai `"use client"`
- [ ] Component yang tidak interaktif menggunakan Server Component
- [ ] Tidak ada penggunaan `any` di TypeScript
- [ ] `useAudio` hook digunakan hanya di `MusicPlayer`
- [ ] `useScroll` / `useInView` digunakan untuk trigger animasi viewport

---

## 7. Checklist Testing

### Fungsionalitas
- [ ] Website dapat dibuka di browser tanpa error
- [ ] LoadingScreen muncul dan hilang setelah ~1 detik
- [ ] Tombol "Open" berfungsi: fade effect, audio play, scroll
- [ ] Audio tidak autoplay saat halaman dibuka
- [ ] MusicPlayer play/pause berfungsi
- [ ] Setiap foto di Gallery dapat diklik dan membuka modal
- [ ] Modal dapat ditutup (klik outside atau tombol X)
- [ ] Confetti muncul tepat saat Footer pertama kali masuk viewport
- [ ] Confetti hanya muncul satu kali per sesi (tidak berulang saat scroll naik-turun)

### Responsiveness
- [ ] Tampilan di 390px tidak ada horizontal scroll
- [ ] Tampilan di 430px tidak ada horizontal scroll
- [ ] Tampilan di desktop (1280px+) tidak rusak
- [ ] Semua touch target berukuran minimal 44x44px
- [ ] Font readable di mobile tanpa zoom

### Performa
- [ ] Semua gambar menggunakan `next/image`
- [ ] Lazy loading aktif pada gambar gallery
- [ ] Tidak ada layout shift (CLS) saat halaman dimuat
- [ ] Font tidak menyebabkan flash of unstyled text

### Error & Warning
- [ ] Tidak ada Hydration Error di console
- [ ] Tidak ada Console Error
- [ ] Tidak ada Console Warning
- [ ] Tidak ada `key` prop warning di list Gallery
- [ ] TypeScript compiler tidak menghasilkan error

### Animasi
- [ ] Semua animasi terasa smooth (60fps target)
- [ ] Tidak ada animasi yang terasa janky atau patah
- [ ] Animasi stagger di Hero berfungsi
- [ ] Animasi fade-up di Intro berfungsi saat scroll
- [ ] Animasi zoom di GalleryModal berfungsi
- [ ] Animasi floating di FloatingParticles berfungsi tanpa mempengaruhi performa

### Pre-Deploy
- [ ] `npm run build` berhasil tanpa error
- [ ] Tidak ada unused import
- [ ] Tidak ada dead code

---

## 8. Catatan Penting

### Tentang `"use client"` dan Server Component
- `app/page.tsx` **harus** Client Component karena mengelola state `isLoading` dan `isOpened`
- `app/layout.tsx` **harus** Server Component
- `Quote.tsx` boleh tetap Server Component jika animasi tidak dibutuhkan secara kritikal, tetapi jika menggunakan Framer Motion `useInView`, harus dijadikan Client Component
- Jangan menambahkan `"use client"` ke file yang tidak membutuhkannya

### Tentang Audio
- `HTMLAudioElement` hanya boleh diinstansiasi di dalam `useEffect` (bukan di top-level) untuk menghindari SSR error
- Gunakan `useRef<HTMLAudioElement | null>` — jangan buat variabel audio di luar ref
- Musik **tidak boleh** autoplay — ini adalah kebijakan browser modern dan juga requirement eksplisit

### Tentang Gallery
- Gallery harus mendukung hingga 50 foto — pastikan `lib/gallery.ts` mudah di-extend
- Jangan gunakan CSS `object-fit: cover` jika itu akan memotong foto — gunakan dimensi natural atau `object-fit: contain` dalam container yang sesuai
- Masonry layout: implementasikan menggunakan CSS columns atau Flexbox multi-column, bukan Grid dengan fixed row height

### Tentang Confetti
- Jangan install library confetti eksternal — implementasikan sendiri menggunakan Framer Motion
- Gunakan `useRef<boolean>` sebagai flag agar confetti hanya berjalan satu kali per sesi

### Tentang Font
- Deklarasikan semua font di `layout.tsx` dan expose sebagai CSS variable (contoh: `--font-heading`, `--font-body`, `--font-quote`)
- Extend Tailwind config untuk menggunakan CSS variable ini
- Jangan import font langsung di dalam component individual

### Tentang Scroll ke Section Berikutnya
- Gunakan `element.scrollIntoView({ behavior: 'smooth' })` atau Framer Motion scroll utility
- Pastikan section Intro memiliki `id` yang bisa dijadikan target scroll

### Tentang Design System
- Warna **harus** didefinisikan sebagai CSS variable dan di-extend ke Tailwind — jangan hardcode hex di class Tailwind
- Gunakan konsistensi: semua shadow dan border-radius mengacu ke token yang sama
- Palet warna: Primary BG `#FDF8F5`, Secondary BG `#F7F1EC`, Accent `#D8BFAA`, Text Accent `#8C6E5A`

---

## 9. Hal-Hal yang Tidak Boleh Dilakukan

| # | Larangan | Alasan |
|---|---|---|
| 1 | Jangan autoplay audio saat halaman dibuka | Requirement eksplisit + kebijakan browser |
| 2 | Jangan gunakan `any` di TypeScript | Requirement coding standard |
| 3 | Jangan gunakan `<img>` biasa untuk gambar | Harus menggunakan `next/image` |
| 4 | Jangan crop foto gallery menjadi kotak | Requirement eksplisit: pertahankan aspect ratio |
| 5 | Jangan install library confetti eksternal | Implementasi mandiri menggunakan Framer Motion |
| 6 | Jangan gunakan animasi yang berlebihan | Desain harus smooth, elegan, tidak ramai |
| 7 | Jangan hardcode warna hex langsung di JSX/TSX | Gunakan design token dari Tailwind config / CSS var |
| 8 | Jangan buat audio instance di luar `useEffect` | Menyebabkan SSR/Hydration error |
| 9 | Jangan trigger confetti lebih dari sekali per sesi | Requirement: hanya sekali saat Footer pertama kali terlihat |
| 10 | Jangan tambahkan section atau konten di luar yang didefinisikan | Ikuti requirement — tidak ada improvisasi konten |
| 11 | Jangan gunakan layout yang menyebabkan horizontal scroll | Requirement responsiveness |
| 12 | Jangan import font langsung di component individual | Semua font harus dikelola di `layout.tsx` |
| 13 | Jangan gunakan `pages/` router | Harus menggunakan App Router |
| 14 | Jangan abaikan `console.error` atau `console.warn` | Semua error dan warning harus bersih sebelum selesai |
| 15 | Jangan gunakan library CSS selain Tailwind CSS | Stack sudah ditentukan |

---

## 10. Enhancements

### Enhancement 1 — Birthday PIN Login
- [x] Ganti tombol "Open" menjadi sistem verifikasi 6-digit PIN.
- [x] Input layout OTP modern (6 kotak input).
- [x] Pemicu otomatis keyboard numerik pada mobile screen.
- [x] Transisi fokus otomatis maju dan mundur (via Backspace).
- [x] Animasi guncang (shake) + warna merah sesaat + pesan error saat PIN salah (`070798`).
- [x] Animasi warna accent + pesan "Unlocking..." + transisi overlay putih + play audio + smooth scroll saat PIN sukses.

*Catatan Selesai Enhancement 1:*
- Kode verifikasi dipasang di `components/Hero.tsx` menggantikan tombol "Open" sederhana.
- Fokus diarahkan otomatis ke field pertama saat dimuat, dan proses checking dijalankan secara real-time tepat setelah digit ke-6 terisi.

### Enhancement 2 — Make a Wish
- [x] Membuat section baru "Make a Wish" di antara Quote dan Footer.
- [x] Desain card putih dengan rounded-[30px], shadow-soft, dan typography warm aesthetic.
- [x] Elemen input textarea dengan placeholder yang sesuai.
- [x] Tombol "Send Wish" ber-border dan shadow soft.
- [x] Integrasi transisi scroll-triggered fade-up via useScroll hook.

*Catatan Selesai Enhancement 2:*
- Komponen `components/Wish.tsx` berhasil dibuat, dirancang secara reusable, dan terintegrasi di `app/page.tsx`.

### Enhancement 3 — Email Integration
- [x] Instalasi Resend SDK (`resend`).
- [x] Membuat API Route Handler `app/api/send-wish/route.ts` (POST) dengan validasi data ketat.
- [x] Pengiriman email server-side dengan subjek "🎂 New Birthday Wish from Gug" ke alamat rizki.sundara.rs@gmail.com.
- [x] Implementasi state loading button ("Sending your wish...") dan disabilitas elemen formulir.
- [x] Animasi partikel bintang emas kecil meluncur ke atas dari tombol selama proses pengiriman.
- [x] Respons UI Sukses dengan layout sapaan berputar (lucide sparkles).
- [x] Respons UI Gagal dengan layout tombol retrying teruji.

*Catatan Selesai Enhancement 3:*
- Integrasi server-side API dan interaksi asinkron client-side selesai dikembangkan. Keamanan token Resend terjaga di lingkungan server.

---

*Dokumen ini adalah source of truth. Jika ada ambiguitas, rujuk ke `requirements.md` sebagai referensi asli.*
