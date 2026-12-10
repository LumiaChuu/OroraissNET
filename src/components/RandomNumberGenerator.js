'use client'

import { useState } from 'react'

export default function RandomNumberGenerator() {
  const [min, setMin] = useState('1')
  const [max, setMax] = useState('100')
  const [result, setResult] = useState('')

  function generate() {
    const a = parseInt(min, 10)
    const b = parseInt(max, 10)
    if (isNaN(a) || isNaN(b) || a >= b) {
      setResult('Masukkan rentang yang valid (min < max).')
      return
    }
    const r = Math.floor(Math.random() * (b - a + 1)) + a
    setResult(String(r))
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Angka terkecil</label>
        <input
          type="number"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>Angka terbesar</label>
        <input
          type="number"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />
      </div>
      <button id="rn-generate" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={generate}>
        Hasilkan Angka
      </button>
      <div
        id="rn-result"
        className={`result-box ${result ? '' : 'empty'}`}
        style={{ marginTop: '1rem', textAlign: 'center', fontSize: '1.5rem', fontWeight: '700' }}
      >
        {result || 'Angka acak akan muncul di sini.'}
      </div>
    </div>
  )
}
