# Birthday Website Requirements

## Objective

Membuat website ucapan ulang tahun yang elegan, hangat, dan interaktif menggunakan Next.js.

Website ini merupakan hadiah digital yang memberikan pengalaman seperti membuka sebuah digital memory book yang penuh dengan kenangan.

Fokus utama adalah pengalaman pengguna pada perangkat mobile.

---

## Technology Stack

Gunakan teknologi berikut:

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- next/font/google
- Next Image

---

## General Requirements

Website akan dibuka melalui smartphone sehingga desain wajib mobile-first dan terlihat nyaman pada ukuran layar sekitar 390–430 px.

Website harus terasa seperti sebuah digital memory book, bukan landing page perusahaan.

Gunakan desain yang bersih, minimalis, elegan, hangat, dan modern.

Hindari tampilan yang terlalu ramai, terlalu banyak warna, maupun animasi yang berlebihan.

Desktop hanya menjadi versi yang lebih lebar, tetapi keseluruhan pengalaman tetap berfokus pada mobile.

---

## Design System

### Color Palette

Gunakan warna warm aesthetic berikut:

Primary Background

#FDF8F5

Secondary Background

#F7F1EC

Accent

#D8BFAA

Text Accent

#8C6E5A

Gunakan shadow yang lembut dan border radius yang cukup besar agar memberikan kesan premium.

---

### Typography

Heading

Playfair Display

Body

Poppins

Quote

Cormorant Garamond

---

## Website Sections

Website terdiri dari beberapa section.

========================

# SECTION 1

## Opening Screen

Hero harus memenuhi seluruh tinggi layar (100vh).

Seluruh konten berada tepat di tengah layar.

Background menggunakan gradient yang lembut.

Tambahkan floating particles yang bergerak sangat pelan.

Semua elemen muncul secara bertahap menggunakan animasi fade.

Tampilkan:

Happy Birthday

Gug

Just a little something for you.

Di bawahnya terdapat tombol:

Open

Saat tombol ditekan:

- tampilkan efek fade putih
- musik mulai diputar
- otomatis scroll ke section berikut

========================

# Music

Gunakan file:

/public/music/happy-birthday.mp3

Musik tidak boleh autoplay.

Musik hanya diputar setelah tombol Open ditekan.

Tambahkan floating music button di kanan bawah.

Button memiliki fungsi:

- Play
- Pause

========================

# SECTION 2

Gunakan gambar:

/public/images/cover.jpg

Foto dibuat cukup besar.

Gunakan border radius sekitar 30px.

Tambahkan shadow yang lembut.

Di bawah foto tampilkan:

Selamat Ulang Tahun Gug

Semoga di setiap langkahmu selalu dipenuhi kesehatan, kebahagiaan, rezeki yang berlimpah, dan hati yang selalu tenang.

Semoga semua yang sedang kamu usahakan berjalan dengan lancar, setiap doa yang kamu panjatkan dikabulkan pada waktu yang terbaik, dan semoga kamu selalu dikelilingi oleh orang-orang yang menyayangimu.

Bahagia selalu ya.

Happy Birthday 🎂

Semua teks muncul menggunakan animasi fade-up ketika masuk viewport.

========================

# SECTION 3

## Gallery

Semua gambar berasal dari:

/public/images/gallery/

Gunakan responsive masonry layout.

Pertahankan aspect ratio asli setiap foto.

Jangan memotong foto menjadi kotak.

Gunakan Next Image.

Tambahkan animasi muncul ketika discroll.

Klik foto membuka modal fullscreen.

Background blur.

Animasi zoom.

Gallery minimal mampu menampilkan hingga 50 foto.

========================

# SECTION 4

## Quote

Buat sebuah card putih.

Tambahkan shadow yang lembut.

Border radius besar.

Isi quote:

Never stop smiling because your smile makes the world a little brighter.

Tambahkan animasi fade ketika muncul.

========================

# SECTION 5

## Footer

Background putih.

Tampilkan:

Thank You

Happy Birthday, Gug 

Saat footer pertama kali terlihat jalankan animasi confetti selama sekitar 4 detik.

========================

# Loading Screen

Saat website pertama kali dibuka tampilkan loading screen selama sekitar 1 detik.

Tampilkan teks:

Preparing your surprise...

Setelah selesai baru tampilkan Hero Section.

========================

# Animation

Seluruh animasi menggunakan Framer Motion.

Gunakan animasi berikut secara halus:

- Fade
- Fade Up
- Scale
- Zoom
- Floating
- Blur Transition

Seluruh animasi harus terasa smooth, elegan, dan tidak berlebihan.

========================

# Responsive

Website wajib mobile-first.

Lebar konten maksimal sekitar 430px pada mobile.

Desktop hanya memperbesar area tampilan tanpa mengubah pengalaman pengguna.

Pastikan tidak ada horizontal scroll.

Pastikan seluruh elemen nyaman disentuh menggunakan jari.

========================

# Performance

Gunakan Next Image.

Gunakan lazy loading.

Gunakan next/font/google.

Optimalkan performa agar tetap ringan.

Tidak boleh ada:

- Hydration Error
- Console Error
- Console Warning
- Layout Shift

========================

# Coding Standard

Pisahkan setiap section menjadi reusable component.

Gunakan TypeScript dengan baik.

Hindari penggunaan any.

Gunakan App Router.

Gunakan Server Component apabila memungkinkan.

Gunakan Client Component hanya ketika membutuhkan state atau animation.

Struktur kode harus clean, reusable, mudah dipelihara, dan mudah dikembangkan.

========================

# Acceptance Criteria

Website dianggap selesai apabila memenuhi seluruh poin berikut:

✅ Mobile-first

✅ Responsive

✅ Elegant UI

✅ Warm aesthetic design

✅ Digital memory book experience

✅ Production Ready

✅ Clean Architecture

✅ Reusable Components

✅ Smooth Animation

✅ Next Image digunakan untuk seluruh gambar

✅ Tidak ada Hydration Error

✅ Tidak ada Console Warning

✅ Tidak ada Horizontal Scroll

✅ Siap deploy ke Vercel