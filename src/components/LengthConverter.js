'use client'

import { useState } from 'react'

const UNITS = [
  { value: 'mm', label: 'Milimeter (mm)' },
  { value: 'cm', label: 'Sentimeter (cm)' },
  { value: 'm', label: 'Meter (m)' },
  { value: 'km', label: 'Kilometer (km)' },
  { value: 'inch', label: 'Inci' },
  { value: 'ft', label: 'Kaki (ft)' },
  { value: 'yd', label: 'Yard (yd)' },
  { value: 'mile', label: 'Mil' },
]

// Konversi ke meter dulu
const TO_METER = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  inch: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mile: 1609.344,
}

export default function LengthConverter() {
  const [from, setFrom] = useState('m')
  const [to, setTo] = useState('cm')
  const [value, setValue] = useState('1')
  const [result, setResult] = useState('')

  function convert(val, fromUnit, toUnit) {
    const inMeters = val * TO_METER[fromUnit]
    return inMeters / TO_METER[toUnit]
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
      `${v.toLocaleString('id-ID')} ${fromLabel} = ${r.toFixed(4).toLocaleString('id-ID')} ${toLabel}`,
    )
  }

  return (
    <div className="tool-body">
      <div className="form-row">
        <label>Nilai panjang</label>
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
      <div id="lc-result" className={result ? 'result-box' : 'result-box empty'}>
        {result || 'Hasil konversi akan muncul di sini.'}
      </div>
    </div>
  )
}
