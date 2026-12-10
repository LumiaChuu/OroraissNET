'use client'

import { useState } from 'react'

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('')
  const [result, setResult] = useState('')

  function calculate() {
    if (!birthDate) {
      setResult('')
      return
    }
    const birth = new Date(birthDate)
    const today = new Date()
    let years = today.getFullYear() - birth.getFullYear()
    let months = today.getMonth() - birth.getMonth()
    let days = today.getDate() - birth.getDate()

    if (days < 0) {
      months -= 1
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += prevMonth.getDate()
    }
    if (months < 0) {
      years -= 1
      months += 12
    }

    setResult(
      `Usia kamu: ${years} tahun, ${months} bulan, ${days} hari`,
    )
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Tanggal lahir</label>
        <input
          type="date"
          id="ac-date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
      </div>
      <button id="ac-calculate" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={calculate}>
        Hitung Usia
      </button>
      <div
        id="ac-result"
        className={`result-box ${result ? '' : 'empty'}`}
        style={{ marginTop: '1rem', textAlign: 'center', fontSize: '1.1rem', fontWeight: '700' }}
      >
        {result || 'Usia akan muncul di sini.'}
      </div>
    </div>
  )
}
