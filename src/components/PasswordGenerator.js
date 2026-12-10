'use client'

import { useState, useEffect } from 'react'

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const NUM = '0123456789'
const SYM = '!@#$%^&*()_+-=[]{}|;:,.<>?'

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [upper, setUpper] = useState(true)
  const [lower, setLower] = useState(true)
  const [number, setNumber] = useState(true)
  const [symbol, setSymbol] = useState(false)
  const [password, setPassword] = useState('')

  function generate() {
    let pool = ''
    if (upper) pool += UPPER
    if (lower) pool += LOWER
    if (number) pool += NUM
    if (symbol) pool += SYM

    if (pool === '') {
      setPassword('Pilih minimal satu tipe karakter.')
      return
    }

    const n = parseInt(length, 10) || 12
    let pw = ''
    for (let i = 0; i < n; i++) {
      pw += pool[Math.floor(Math.random() * pool.length)]
    }
    setPassword(pw)
  }

  useEffect(() => {
    generate()
  }, [length, upper, lower, number, symbol])

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Panjang kata sandi</label>
        <input
          id="pw-length"
          type="number"
          min="4"
          max="128"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value, 10) || 12)}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} />
          Huruf besar (A-Z)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={lower} onChange={(e) => setLower(e.target.checked)} />
          Huruf kecil (a-z)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={number} onChange={(e) => setNumber(e.target.checked)} />
          Angka (0-9)
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', cursor: 'pointer' }}>
          <input type="checkbox" checked={symbol} onChange={(e) => setSymbol(e.target.checked)} />
          Simbol (!@#...)
        </label>
      </div>
      <button
        id="pw-generate"
        className="btn btn-primary"
        style={{ width: '100%' }}
        onClick={generate}
      >
        Generate Kata Sandi
      </button>
      <div
        id="pw-result"
        className={`result-box ${password ? '' : 'empty'}`}
        style={{ marginTop: '1rem', textAlign: 'center', fontSize: '1.1rem' }}
      >
        {password || 'Kata sandi akan muncul di sini.'}
      </div>
    </div>
  )
}
