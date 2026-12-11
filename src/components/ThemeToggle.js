'use client'

import { useEffect, useState } from 'react'
// Theme toggle v2 — force rebuild

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('ororaiss-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial =
      saved === 'light' || saved === 'dark' ? saved : prefersDark ? 'dark' : 'light'
    setTheme(initial)
    if (initial === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('ororaiss-theme', next)
    if (next === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  if (!mounted) return null

  return (
    <button
      className="btn btn-outline"
      style={{ padding: '0.5rem 0.9rem', fontSize: '0.9rem', minWidth: 'auto' }}
      onClick={toggle}
      aria-label="Ubah tema"
    >
      {theme === 'dark' ? '☀️ Terang' : '🌙 Gelap'}
    </button>
  )
}
