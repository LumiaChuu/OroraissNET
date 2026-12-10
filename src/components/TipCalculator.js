'use client'

import { useState } from 'react'

export default function TipCalculator() {
  const [bill, setBill] = useState('')
  const [tipPercent, setTipPercent] = useState('15')
  const [people, setPeople] = useState('1')
  const [tipResult, setTipResult] = useState('')
  const [totalResult, setTotalResult] = useState('')
  const [perPersonResult, setPerPersonResult] = useState('')

  function calculate() {
    const b = parseFloat(bill)
    const p = parseFloat(tipPercent)
    const n = parseInt(people, 10) || 1
    if (isNaN(b) || b < 0 || isNaN(p) || p < 0 || n < 1) {
      setTipResult('')
      setTotalResult('')
      setPerPersonResult('')
      return
    }
    const tip = b * (p / 100)
    const total = b + tip
    const perPerson = total / n

    setTipResult(`Tip: Rp${tip.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`)
    setTotalResult(`Total: Rp${total.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`)
    setPerPersonResult(`Per orang: Rp${perPerson.toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`)
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Jumlah tagihan (Rp)</label>
        <input
          type="number"
          step="1000"
          value={bill}
          onChange={(e) => {
            setBill(e.target.value)
            calculate()
          }}
        />
      </div>
      <div className="form-row">
        <label>Persentase tip (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={tipPercent}
          onChange={(e) => {
            setTipPercent(e.target.value)
            calculate()
          }}
        />
      </div>
      <div className="form-row">
        <label>Jumlah orang</label>
        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => {
            setPeople(e.target.value)
            calculate()
          }}
        />
      </div>
      <div
        id="tc-tip"
        className="result-box"
        style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--primary)' }}
      >
        {tipResult || 'Tagihan akan dihitung di sini.'}
      </div>
      <div
        id="tc-total"
        className="result-box"
        style={{ fontSize: '1.1rem', fontWeight: '700' }}
      >
        {totalResult || ''}
      </div>
      <div
        id="tc-perperson"
        className="result-box"
        style={{ fontSize: '0.95rem', color: 'var(--muted)' }}
      >
        {perPersonResult || ''}
      </div>
    </div>
  )
}
