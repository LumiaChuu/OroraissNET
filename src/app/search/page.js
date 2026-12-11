import { Suspense } from 'react'
import SearchClient from './SearchClient'

export const metadata = {
  title: 'Pencarian — Ororaiss',
  description: 'Cari ringkasan buku dan tools di Ororaiss.',
}

export default function Search() {
  return (
    <Suspense
      fallback={
        <section className="section summary-shell">
          <div className="summary-card">
            <p style={{ color: 'var(--muted)' }}>Memuat pencarian…</p>
          </div>
        </section>
      }
    >
      <SearchClient />
    </Suspense>
  )
}
