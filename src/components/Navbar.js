'use client'

import Link from 'next/link'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="nav" aria-label="Navigasi utama">
      <div className="nav-inner">
        <Link href="/" className="brand">
          Ororaiss
        </Link>
        <ThemeToggle />
        <button
          className="nav-toggle"
          aria-label="Buka menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <ul
          className={`nav-links ${open ? 'open' : ''}`}
          role="menu"
        >
          <li role="none">
            <Link href="/" className={open ? '' : undefined} onClick={() => setOpen(false)}>
              Beranda
            </Link>
          </li>
          <li role="none">
            <Link href="/summaries" onClick={() => setOpen(false)}>
              Ringkasan Buku
            </Link>
          </li>
          <li role="none">
            <Link href="/tools" onClick={() => setOpen(false)}>
              Tools
            </Link>
          </li>
          <li role="none">
            <Link href="/about" onClick={() => setOpen(false)}>
              Tentang
            </Link>
          </li>
          <li role="none">
            <Link href="/search" onClick={() => setOpen(false)}>
              Pencarian
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
