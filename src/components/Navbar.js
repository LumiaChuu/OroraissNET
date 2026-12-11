'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/summaries', label: 'Ringkasan Buku' },
  { href: '/tools', label: 'Tools' },
  { href: '/about', label: 'Tentang' },
  { href: '/search', label: 'Pencarian' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    function onResize() {
      if (window.innerWidth > 900) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <nav className="nav" aria-label="Navigasi utama">
      <div className="nav-inner">
        <Link href="/" className="brand">
          Ororaiss
        </Link>
        <div className="nav-right">
          <ul className={`nav-links ${open ? 'open' : ''}`} id="primary-menu">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <button
            className="nav-toggle"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="primary-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </nav>
  )
}
