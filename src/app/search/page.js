'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { books } from '@/data/books'
import { tools } from '@/data/tools'

export const metadata = {
  title: 'Pencarian — Ororaiss',
  description: 'Cari ringkasan buku dan tools di Ororaiss.',
}

export default function Search() {
  const searchParams = useSearchParams()
  const query = (searchParams.get('q') || '').toLowerCase().trim()

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query) ||
      b.author.toLowerCase().includes(query) ||
      b.category.toLowerCase().includes(query) ||
      b.excerpt.toLowerCase().includes(query)
  )

  const filteredTools = tools.filter(
    (t) =>
      t.title.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query) ||
      t.description.toLowerCase().includes(query)
  )

  return (
    <section className="section summary-shell">
      <div className="summary-card">
        <h1>Pencarian</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const input = e.target.elements.q
            const url = new URL(window.location)
            url.searchParams.set('q', input.value)
            window.history.pushState({}, '', url)
            window.location.reload()
          }}
          style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}
        >
          <input
            name="q"
            type="text"
            placeholder="Cari buku atau tools..."
            defaultValue={query}
            style={{
              flex: 1,
              padding: '0.6rem 0.8rem',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              fontSize: '0.95rem',
            }}
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ padding: '0.6rem 1rem', fontSize: '0.9rem' }}
          >
            Cari
          </button>
        </form>

        {query && (
          <>
            <h2 style={{ marginBottom: '1rem' }}>Hasil untuk "{query}"</h2>

            <h3 style={{ marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--muted)' }}>
              Ringkasan Buku ({filteredBooks.length})
            </h3>
            <div className="grid" style={{ marginBottom: '2rem' }}>
              {filteredBooks.map((book) => (
                <article
                  key={book.slug}
                  className="card"
                  style={{ marginBottom: '0' }}
                >
                  <span className="card-kind">{book.category}</span>
                  <h3 style={{ marginBottom: '0.35rem' }}>{book.title}</h3>
                  <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>{book.excerpt}</p>
                  <div className="card-footer">
                    <span>{book.readTime}</span>
                    <Link
                      href={`/summaries/${book.slug}`}
                      className="btn btn-outline"
                      style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
                    >
                      Baca
                    </Link>
                  </div>
                </article>
              ))}
              {filteredBooks.length === 0 && (
                <p style={{ color: 'var(--muted)', textAlign: 'center' }}>
                  Tidak ada buku yang cocok.
                </p>
              )}
            </div>

            <h3 style={{ marginBottom: '0.5rem', color: 'var(--muted)' }}>
              Tools ({filteredTools.length})
            </h3>
            <div className="grid" style={{ marginBottom: '2rem' }}>
              {filteredTools.map((tool) => (
                <article
                  key={tool.slug}
                  className="card"
                  style={{ marginBottom: '0' }}
                >
                  <span className="card-kind">{tool.category}</span>
                  <h3 style={{ marginBottom: '0.35rem' }}>{tool.title}</h3>
                  <p style={{ color: 'var(--muted)', marginBottom: '1rem' }}>{tool.description}</p>
                  <div className="card-footer">
                    <span>{tool.offline ? 'Offline' : 'Online'}</span>
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="btn btn-outline"
                      style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
                    >
                      Buka
                    </Link>
                  </div>
                </article>
              ))}
              {filteredTools.length === 0 && (
                <p style={{ color: 'var(--muted)', textAlign: 'center' }}>
                  Tidak ada tool yang cocok.
                </p>
              )}
            </div>
          </>
        )}

        {!query && (
          <p style={{ color: 'var(--muted)' }}>
            Ketik kata kunci di atas untuk mencari ringkasan buku atau tools.
          </p>
        )}
      </div>
    </section>
  )
}
