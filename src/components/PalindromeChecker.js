'use client'

import { useState } from 'react'

export default function PalindromeChecker() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')

  function check() {
    if (text.trim() === '') {
      setResult('')
      return
    }
    const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, '')
    const reversed = cleaned.split('').reverse().join('')
    const isPal = cleaned.length > 0 && cleaned === reversed

    if (isPal) {
      setResult(
        '<span style="color:var(--success); font-weight:700">✓ Palindrom!</span> Kalimat ini sama dibaca dari depan maupun belakang.',
      )
    } else {
      setResult(
        '<span style="color:var(--danger); font-weight:700">✗ Bukan palindrom.</span>',
      )
    }
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Masukkan kalimat</label>
        <input
          id="pal-text"
          type="text"
          placeholder="Contoh: KASUR RUSAK atau Ibu Ratna antar ubi"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (e.target.value.trim() === '') setResult('')
          }}
        />
      </div>
      <button id="pal-check" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={check}>
        Cek Sekarang
      </button>
      <div
        id="pal-result"
        className={`result-box ${result ? '' : 'empty'}`}
        style={{ marginTop: '1rem', textAlign: 'center' }}
        dangerouslySetInnerHTML={{ __html: result }}
      >
        {result || ''}
      </div>
    </div>
  )
}
