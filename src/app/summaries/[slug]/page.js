import Link from 'next/link'
import { books } from '@/data/books'

export async function generateStaticParams() {
  return books.map((book) => ({
    slug: book.slug,
  }))
}

export async function generateMetadata({ params }) {
  const book = books.find((b) => b.slug === params.slug)
  if (!book) {
    return { title: 'Buku tidak ditemukan — Ororaiss' }
  }
  return {
    title: `Ringkasan: ${book.title} — Ororaiss`,
    description: book.excerpt,
  }
}

export default function SummaryPage({ params }) {
  const book = books.find((b) => b.slug === params.slug)

  if (!book) {
    return (
      <section className="section summary-shell">
        <p>Ringkasan tidak ditemukan.</p>
        <Link href="/summaries">Kembali ke daftar</Link>
      </section>
    )
  }

  return (
    <section className="summary-shell">
      <Link href="/summaries" className="back-link">
        ← Kembali ke daftar ringkasan
      </Link>
      <div className="summary-card">
        <h1>{book.title}</h1>
        <div className="summary-meta">
          <span>👤 {book.author}</span>
          <span>🏷️ {book.category}</span>
          <span>⏱️ {book.readTime}</span>
        </div>
        <div className="summary-content" dangerouslySetInnerHTML={{ __html: book.content }} />
      </div>
    </section>
  )
}
