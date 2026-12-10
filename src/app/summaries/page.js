import Link from 'next/link'
import { books } from '@/data/books'
import BookCard from '@/components/BookCard'

export const metadata = {
  title: 'Ringkasan Buku — Ororaiss',
  description: 'Daftar ringkasan isi buku dari berbagai genre di Ororaiss.',
}

export default function Summaries() {
  return (
    <section className="section">
      <div className="section-header">
        <h2>Ringkasan Buku</h2>
        <p>
          Baca rangkuman inti dari buku-buku terpilih. Pilih salah satu untuk
          memulai.
        </p>
      </div>
      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.slug} book={book} />
        ))}
      </div>
      <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--muted)' }}>
        <Link href="/" style={{ fontWeight: 700, color: 'var(--primary)' }}>
          ← Kembali ke Beranda
        </Link>
      </p>
    </section>
  )
}
