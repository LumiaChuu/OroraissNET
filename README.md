# Ororaiss

Blog serbaguni yang berisi berbagai ringkasan isi buku dan tools random.

## Fitur
- **Ringkasan Buku** — kumpulan ringkasan isi buku dari berbagai genre, bisa dibuka satu per satu.
- **Tools Random** — kalkulator, konverter suhu, penghitung kata, generator kata sandi, dan cek palindrom. Semua berjalan di browser, tidak mengirim data ke server mana pun.
- Desain responsif, nyama diakses dari ponsel maupun komputer.

## Struktur
```
src/app/             -> Halaman situs (beranda, daftar, dan detail tiap buku/tool)
src/components/      -> Komponen yang digunakan ulang (Navbar, Footer, Card, tiap tool)
src/data/            -> Data konten (ringkasan buku dan daftar tools)
src/styles/globals.css -> Gaya situs
vercel.json          -> Konfigurasi deploy
```

## Menjalankan secara lokal
```bash
# Install dependensi
pnpm install

# Jalankan development server
pnpm dev
```

Buka `http://localhost:3000`.

## Deploy
Dorong kode ini ke GitHub, lalu hubungkan repository dengan layanan hosting favorit Anda (misalnya Vercel) untuk men-deploy situs.

## Script
- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm start` — production server
- `pnpm lint` — lint
