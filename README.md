# Ororaiss

Blog serbaguni yang berisi berbagai ringkasan isi buku dan tools random.

## Fitur
- **Ringkasan Buku** — kumpulan ringkasan isi buku dari berbagai genre.
- **Tools Random** — kalkulator, konverter suhu, penghitung kata, generator kata sandi, dan lain-lain.
- Desain responsif dan ringan (static HTML/CSS/JS, siap untuk GitHub Pages).

## Struktur
```
index.html             -> Beranda
summaries.html         -> Daftar ringkasan buku
summaries/*.html       -> Halaman detail setiap ringkasan
tools.html             -> Daftar tools
tools/*.html           -> Halaman setiap tool
assets/css/style.css   -> Gaya situs
assets/js/main.js      -> Interaksi umum
assets/js/tools.js     -> Logika tools
```

## Menjalankan secara lokal
Buka `index.html` langsung di browser, atau pakai live server:
```bash
npx serve .
```

## Deploy
Dorong ke `main` lalu aktifkan GitHub Pages di pengaturan repository.
