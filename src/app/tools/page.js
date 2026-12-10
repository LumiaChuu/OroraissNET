import Link from 'next/link'
import { tools } from '@/data/tools'
import ToolCard from '@/components/ToolCard'

export const metadata = {
  title: 'Tools Random — Ororaiss',
  description: 'Kumpulan tools random berguna: kalkulator, konverter suhu, penghitung kata, generator kata sandi, dan cek palindrom.',
}

export default function Tools() {
  return (
    <section className="section">
      <div className="section-header">
        <h2>Tools Random</h2>
        <p>
          Semua tools berjalan di browser (offline-friendly) dan tidak mengirim
          data ke mana pun.
        </p>
      </div>
      <div className="grid">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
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
