# Ororaiss

Blog serbaguni yang berisi berbagai ringkasan isi buku dan tools random, dibangun dengan **Next.js 14 (App Router)** dan siap di-deploy ke **Vercel**.

## Fitur
- **Ringkasan Buku** — konten dinamis dari `src/data/books.js`, dengan routing dinamis `/summaries/[slug]`.
- **Tools Random** — kalkulator, konverter suhu, penghitung kata, generator kata sandi, cek palindrom. Semua berjalan di browser (client-side), tidak mengirim data ke server. Routing dinamis `/tools/[slug]`.
- Desain responsif, siap seluler.

## Struktur
```
src/app/
  page.js                  -> Beranda
  summaries/page.js        -> Daftar ringkasan buku
  summaries/[slug]/page.js -> Detail ringkasan (dinamis)
  tools/page.js            -> Daftar tools
  tools/[slug]/page.js     -> Detail tool (dinamis)
src/components/            -> Navbar, Footer, Card, tiap tool
src/data/
  books.js                 -> Data ringkasan buku
  tools.js                 -> Data tools
src/styles/globals.css     -> Gaya situs
vercel.json                -> Konfigurasi Vercel
```

## Menjalankan secara lokal
```bash
# Install dependensi
pnpm install

# Jalankan development server
pnpm dev
```
Buka `http://localhost:3000`.

> **Catatan Termux/Android:** build lokal (`pnpm build`) mungkin gagal karena Next.js mencoba unduh native SWC binary untuk platform `android-arm64` yang tidak tersedia di npm. Ini hanya berlaku di perangkat Android. Kode itu sendiri valid dan akan build normal di server Vercel (Linux standar).

## Deploy ke Vercel
1. Dorong kode ini ke GitHub (sudah di `https://github.com/LumiaChuu/OroraissNET`).
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → impor repo `OroraissNET`.
3. Vercel otomatis mendeteksi Next.js dan men-deploy.
4. Situs akan live di `https://ororaiss.vercel.app` (atau domain yang Anda atur).

## Script
- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm start` — production server
- `pnpm lint` — lint
