'use client'

import { useState } from 'react'

export default function WordCounter() {
  const [text, setText] = useState('')

  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length
  const chars = text.length

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Teks</label>
        <textarea
          id="wc-text"
          placeholder="Ketik atau tempelkan teks di sini..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', color: 'var(--muted)' }}>
        <span>
          <strong>Kata:</strong>{' '}
          <span style={{ color: 'var(--primary)' }}>{words.toLocaleString('id-ID')}</span>
        </span>
        <span>
          <strong>Karakter:</strong>{' '}
          <span style={{ color: 'var(--primary)' }}>{chars.toLocaleString('id-ID')}</span>
        </span>
      </div>
    </div>
  )
}
