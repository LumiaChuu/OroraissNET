'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    // Kelas 'dark' sudah dipasang script di layout sebelum paint;
    // ini hanya menyelaraskan label tombol dengan tema aktif.
    const initial = document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light'
    setTheme(initial)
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

  return (
    <button
      className="btn btn-outline theme-toggle"
      onClick={toggle}
      aria-label="Ubah tema"
      aria-pressed={theme === 'dark'}
      title={theme === 'dark' ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
      <span className="theme-toggle-label">{theme === 'dark' ? 'Terang' : 'Gelap'}</span>
    </button>
  )
}
