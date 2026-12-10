import Link from 'next/link'
import { books } from '@/data/books'
import { tools } from '@/data/tools'
import BookCard from '@/components/BookCard'
import ToolCard from '@/components/ToolCard'

export const metadata = {
  title: 'Ororaiss — Beranda',
  description: 'Ringkasan isi buku dan tools random di Ororaiss.',
}

export default function Home() {
  const featuredBooks = books.slice(0, 3)

  return (
    <>
      <header className="hero">
        <h1>Ororaiss</h1>
        <p>
          Blog serbaguni dengan berbagai <strong>ringkasan isi buku</strong> dan{' '}
          <strong>tools random</strong> yang berguna untuk aktivitas harian.
        </p>
        <div className="hero-actions">
          <Link href="/summaries" className="btn btn-primary">
            <span className="btn-icon">📚</span> Lihat Ringkasan
          </Link>
          <Link href="/tools" className="btn btn-outline">
            <span className="btn-icon">🛠️</span> Coba Tools
          </Link>
        </div>
      </header>

      <section className="section">
        <div className="section-header">
          <h2>Ringkasan Buku Populer</h2>
          <p>Baca rangkuman inti dari buku-buku terbaik berbagai genre.</p>
        </div>
        <div className="grid">
          {featuredBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--muted)' }}>
          <Link href="/summaries" style={{ fontWeight: 700, color: 'var(--primary)' }}>
            Lihat semua ringkasan →
          </Link>
        </p>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="section-header">
          <h2>Tools Random</h2>
          <p>
            Kalkulator, konverter, penghitung kata, generator kata sandi, dan
            masih banyak lagi.
          </p>
        </div>
        <div className="grid">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </>
  )
}
