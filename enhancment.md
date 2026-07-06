Baca terlebih dahulu:

- implementation.md
- seluruh source code yang sudah ada

Gunakan implementation.md sebagai source of truth.

Kerjakan enhancement berikut tanpa mengubah desain utama website.

======================================================
ENHANCEMENT 1 [COMPLETED]
Ganti tombol "Open" menjadi PIN Birthday
======================================================

*Catatan Selesai Enhancement 1:*
- Sistem verifikasi PIN 6-digit modern telah menggantikan tombol "Open" di komponen `Hero.tsx`.
- Kode verifikasi yang valid dikonfigurasi ke: `070798`.
- Setiap kotak input mendukung pemuatan keyboard numerik seluler secara otomatis (`inputMode="numeric"`) serta mendukung navigasi fokus otomatis (maju setelah pengisian angka, mundur via backspace).
- Dilengkapi penanganan visual feedback: shake animation + input merah saat salah, serta transisi warna accent + visual "Unlocking..." sebelum memicu transisi overlay halaman.


Pada Hero, ganti tombol "Open" menjadi sistem verifikasi PIN.

Tampilkan:

Di bawahnya tampilkan:

Enter Your Birthday

Gunakan 6 digit PIN.

PIN yang benar adalah:

070798

Gunakan tampilan OTP modern dengan 6 kotak input.

Requirements:

- Mobile First
- Keyboard otomatis numeric pada smartphone
- Focus otomatis berpindah ke kotak berikutnya
- Backspace kembali ke kotak sebelumnya
- Tidak menggunakan custom numeric keypad

Saat user mengetik:

○ ○ ○ ○ ○ ○

↓

● ○ ○ ○ ○ ○

↓

● ● ○ ○ ○ ○

dst.

Jika PIN salah:

- Shake animation
- Seluruh kotak berubah merah sesaat
- Tampilkan:

Incorrect Birthday

Please try again.

Lalu reset input.

Jika PIN benar:

- Semua kotak berubah warna accent
- Tampilkan tulisan:

Unlocking...

- Jalankan white overlay transition
- Mulai memutar musik
- Smooth scroll ke Intro
- Tampilkan MusicPlayer

======================================================
ENHANCEMENT 2 [COMPLETED]
Make a Wish
======================================================

*Catatan Selesai Enhancement 2:*
- Membuat komponen baru `components/Wish.tsx` yang berisi section kartu putih elegan dengan style bayangan halus (`shadow-soft`) dan border-radius besar (`rounded-[30px]`) yang selaras dengan design system.
- Menampilkan judul "Make a Wish" dengan subtitle "Every birthday begins with a wish. Take a moment and make one."
- Menyediakan textarea modis dengan placeholder "Write your wish here..." beserta tombol "Send Wish".
- Menambahkan layout transisi fade-up via Framer Motion yang dipicu dengan `useScroll` hook saat kartu tersebut memasuki layar.
- Mengintegrasikan section baru ini di `app/page.tsx` tepat setelah komponen `Quote` dan sebelum komponen `Footer`.


Tambahkan section baru setelah Quote dan sebelum Footer.

Section terdiri dari:

Title

Make a Wish

Subtitle

Every birthday begins with a wish.

Take a moment and make one.

Tambahkan textarea elegan.

Placeholder:

Write your wish here...

Tambahkan tombol:

Send Wish

======================================================
ENHANCEMENT 3 [COMPLETED]
Kirim Wish ke Email
======================================================

*Catatan Selesai Enhancement 3:*
- Mengintegrasikan modul `resend` (Resend SDK) untuk pengiriman email server-side.
- Membuat API Route Handler di `app/api/send-wish/route.ts` (POST) yang membaca isi payload JSON `wish`, melakukan validasi data ketat, dan mengirimkan isi wish ke alamat email target `rizki.sundara.rs@gmail.com` menggunakan key `RESEND_API_KEY` (disimpan aman di server-side).
- Pada client-side (`components/Wish.tsx`), menambahkan penanganan status submit:
  1. Tombol loading yang menonaktifkan input/tombol serta menampilkan teks `"Sending your wish..."`.
  2. Animasi partikel bintang emas kecil (`✦`) yang meluncur ke atas dari tombol saat proses pengiriman berlangsung.
  3. Desain feedback sukses: ikon sparkles berputar, pesan `"Your wish has been sent."`, sub-message `"May all your wishes come true."`, dan teks penutup `"Happy Birthday 🤍"`.
  4. Desain feedback gagal: ikon peringatan merah, pesan `"Sorry... Your wish couldn't be sent. Please try again."`, beserta tombol retrying untuk kembali ke state penulisan formulir awal.


Saat tombol "Send Wish" ditekan:

Kirim isi wish ke email menggunakan Next.js Route Handler.

Gunakan server-side API.

JANGAN mengirim email langsung dari client.

Gunakan Resend.

Gunakan Environment Variable:

RESEND_API_KEY

Email penerima:

rizki.sundara.rs@gmail.com

Subject email:

🎂 New Birthday Wish from Gug

Isi email:

New Birthday Wish

--------------------------------

Wish:

{isi wish}

--------------------------------

Sent from Birthday Website

Tidak perlu menyimpan data ke database.

Tidak perlu login.

Tidak perlu Browser, Device ataupun User Agent.

Hanya kirim isi wish ke email.

======================================================
Response UI
======================================================

Saat tombol "Send Wish" ditekan:

1. Tombol berubah menjadi loading:

Sending your wish...

2. Munculkan animasi bintang kecil yang bergerak ke atas.

3. Setelah email berhasil dikirim tampilkan:

✨

Your wish has been sent.

May all your wishes come true.

Happy Birthday 🤍

Jika gagal:

Tampilkan card kecil yang elegan:

Sorry...

Your wish couldn't be sent.

Please try again.

======================================================
Technical Requirements
======================================================

- Gunakan App Router
- Gunakan Route Handler
- Gunakan Resend SDK
- Gunakan TypeScript
- Gunakan Framer Motion
- Gunakan Next.js Best Practice
- Mobile First
- Production Ready
- Jangan expose API Key ke client
- Semua proses pengiriman email dilakukan di server

======================================================
Validation
======================================================

Pastikan:

- npm run dev berhasil
- npm run build berhasil
- Tidak ada Hydration Error
- Tidak ada TypeScript Error
- Tidak ada ESLint Warning

Pastikan:

- PIN bekerja dengan benar
- Musik hanya diputar setelah PIN benar
- Wish berhasil dikirim ke email:
  rizki.sundara.rs@gmail.com
- UI sukses dan gagal berjalan dengan baik

======================================================
Documentation
======================================================

Perbarui implementation.md.

Tambahkan enhancement ini beserta checklist yang telah selesai.

======================================================
Output
======================================================

Berikan hanya:

- Ringkasan pekerjaan
- File yang dibuat atau diubah
- Hasil validasi

Jangan tampilkan source code.

Setelah selesai berhenti dan tunggu instruksi berikutnya.