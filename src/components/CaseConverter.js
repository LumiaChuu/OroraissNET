'use client'

import { useState } from 'react'

const CASES = [
  { value: 'upper', label: 'HURUF BESAR' },
  { value: 'lower', label: 'huruf kecil' },
  { value: 'title', label: 'Huruf Judul' },
  { value: 'sentence', label: 'Kalimat pertama' },
  { value: 'inverse', label: 'tErBalIK Huruf' },
]

export default function CaseConverter() {
  const [text, setText] = useState('')
  const [caseType, setCaseType] = useState('upper')
  const [result, setResult] = useState('')

  function convert(t, type) {
    switch (type) {
      case 'upper':
        return t.toUpperCase()
      case 'lower':
        return t.toLowerCase()
      case 'title':
        return t
          .split(' ')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ')
      case 'sentence':
        return t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()
      case 'inverse':
        return t
          .split('')
          .map((ch) =>
            ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase(),
          )
          .join('')
      default:
        return t
    }
  }

  function update() {
    if (text.trim() === '') {
      setResult('')
      return
    }
    setResult(convert(text, caseType))
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Teks</label>
        <textarea
          id="cc-text"
          placeholder="Ketik teks di sini..."
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            update()
          }}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
        {CASES.map((c) => (
          <label
            key={c.value}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            <input
              type="radio"
              name="cc-case"
              value={c.value}
              checked={caseType === c.value}
              onChange={(e) => {
                setCaseType(e.target.value)
                update()
              }}
            />
            {c.label}
          </label>
        ))}
      </div>
      <div
        id="cc-result"
        className={`result-box ${result ? '' : 'empty'}`}
        style={{ marginTop: '1rem', textAlign: 'center', fontSize: '1.1rem', fontWeight: '700' }}
      >
        {result || 'Hasil konversi akan muncul di sini.'}
      </div>
    </div>
  )
}
