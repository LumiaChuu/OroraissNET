export const metadata = {
  title: 'Tentang Ororaiss',
  description: 'Tentang blog ringkasan buku dan tools random Ororaiss.',
}

export default function About() {
  return (
    <section className="section summary-shell">
      <div className="summary-card">
        <h1>Tentang Ororaiss</h1>
        <p className="summary-meta" style={{ marginBottom: '1.5rem' }}>
          Blog ringkasan buku dan tools random untuk pembelajaran harian.
        </p>
        <div className="summary-content">
          <h2>Visi</h2>
          <p>
            Ororaiss hadir sebagai ruang sederhana untuk berbagi pengetahuan
            dari berbagai buku serta tools kecil yang berguna dalam aktivitas
            sehari-hari. Semua ringkasan ditulis untuk memberikan gambaran
            inti dari sebuah buku, bukan untuk menggantikan bacaan buku asli.
          </p>

          <h2>Apa yang Ada di Sini</h2>
          <ul>
            <li>
              <strong>Ringkasan Buku</strong> — rangkuman inti dari buku-buku
              berbagai genre: produktivitas, keuangan, filsafat, psikologi,
              dan fiksi.
            </li>
            <li>
              <strong>Tools Random</strong> — kalkulator, konverter, penghitung
              kata, generator kata sandi, dan masih banyak lagi. Semua berjalan
              di browser dan tidak mengirim data ke mana pun.
            </li>
          </ul>

          <h2>Catatan</h2>
          <p>
            Konten di Ororaiss dibuat untuk referensi pribadi dan edukasi.
            Untuk memahami isi buku secara mendalam, kami sangat menyarankan
            untuk membaca buku asli.
          </p>

          <h2>Kontak</h2>
          <p>
            Masukan, saran, atau kolaborasi bisa dikirim ke:{' '}
            <a href="mailto:hello@ororaiss.com">hello@ororaiss.com</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
