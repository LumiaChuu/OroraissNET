'use client'

import { useState } from 'react'

const UNITS = [
  { value: 'C', label: 'Celsius (°C)' },
  { value: 'F', label: 'Fahrenheit (°F)' },
  { value: 'K', label: 'Kelvin (K)' },
]

export default function TemperatureConverter() {
  const [from, setFrom] = useState('C')
  const [to, setTo] = useState('F')
  const [value, setValue] = useState('0')
  const [result, setResult] = useState('')

  function convert(val, fromUnit, toUnit) {
    let c
    if (fromUnit === 'C') c = val
    else if (fromUnit === 'F') c = (val - 32) * (5 / 9)
    else if (fromUnit === 'K') c = val - 273.15

    let r
    if (toUnit === 'C') r = c
    else if (toUnit === 'F') r = c * (9 / 5) + 32
    else if (toUnit === 'K') r = c + 273.15

    return r
  }

  function update() {
    const v = parseFloat(value)
    if (isNaN(v)) {
      setResult('')
      return
    }
    const r = convert(v, from, to)
    const fromLabel = UNITS.find((u) => u.value === from).label
    const toLabel = UNITS.find((u) => u.value === to).label
    setResult(
      `${v.toLocaleString('id-ID')}° ${fromLabel} = ${r.toFixed(2).toLocaleString('id-ID')}° ${toLabel}`,
    )
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Nilai suhu</label>
        <input
          type="number"
          step="any"
          placeholder="Masukkan angka..."
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            update()
          }}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <div className="form-row">
          <label>Dari</label>
          <select value={from} onChange={(e) => { setFrom(e.target.value); update() }}>
            {UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Ke</label>
          <select value={to} onChange={(e) => { setTo(e.target.value); update() }}>
            {UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div id="temp-result" className={result ? 'result-box' : 'result-box empty'}>
        {result || 'Hasil konversi akan muncul di sini.'}
      </div>
    </div>
  )
}
