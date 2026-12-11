import Link from 'next/link'
import { tools } from '@/data/tools'
import Calculator from '@/components/Calculator'
import TemperatureConverter from '@/components/TemperatureConverter'
import WordCounter from '@/components/WordCounter'
import PasswordGenerator from '@/components/PasswordGenerator'
import PalindromeChecker from '@/components/PalindromeChecker'
import RandomNumberGenerator from '@/components/RandomNumberGenerator'
import AgeCalculator from '@/components/AgeCalculator'
import CaseConverter from '@/components/CaseConverter'
import TipCalculator from '@/components/TipCalculator'
import LengthConverter from '@/components/LengthConverter'

const TOOL_COMPONENTS = {
  calculator: Calculator,
  temperature: TemperatureConverter,
  'word-counter': WordCounter,
  'password-generator': PasswordGenerator,
  palindrome: PalindromeChecker,
  'random-number': RandomNumberGenerator,
  'age-calculator': AgeCalculator,
  'case-converter': CaseConverter,
  'tip-calculator': TipCalculator,
  'length-converter': LengthConverter,
}

export async function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }))
}

export async function generateMetadata({ params }) {
  const tool = tools.find((t) => t.slug === params.slug)
  if (!tool) {
    return { title: 'Tool tidak ditemukan — Ororaiss' }
  }
  return {
    title: `${tool.title} — Ororaiss`,
    description: tool.description,
  }
}

export default function ToolPage({ params }) {
  const tool = tools.find((t) => t.slug === params.slug)
  const ToolComponent = TOOL_COMPONENTS[params.slug]

  if (!tool || !ToolComponent) {
    return (
      <section className="section tool-shell">
        <div className="tool-main">
          <div className="tool-card">
            <h1>Tool tidak ditemukan</h1>
            <p className="tool-desc">Tool yang kamu cari tidak tersedia.</p>
            <Link href="/tools">Kembali ke daftar tools</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="tool-shell">
      <div className="tool-main">
        <Link href="/tools" className="back-link">
          ← Kembali ke daftar tools
        </Link>
        <div className="tool-card">
          <h1>{tool.icon} {tool.title}</h1>
          <p className="tool-desc">{tool.description}</p>
          <ToolComponent />
        </div>
      </div>
      <div className="tool-sidebar">
        <div className="tool-card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Tentang Tool</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: '1rem' }}>
            {tool.description} Semua perhitungan dilakukan sepenuhnya di
            browser, tidak ada data yang dikirim ke server.
          </p>
          <ul style={{ fontSize: '0.85rem', color: 'var(--muted)', marginBottom: '1rem' }}>
            <li>Kategori: {tool.category}</li>
            <li>Mode: {tool.offline ? 'Offline (client-side)' : 'Online'}</li>
          </ul>
          <Link href="/" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '0.9rem' }}>
            Beranda
          </Link>
        </div>
      </div>
    </section>
  )
}
