'use client'

import { useState } from 'react'

export default function Calculator() {
  const [current, setCurrent] = useState('0')

  function handlePress(action) {
    setCurrent((prev) => {
      if (action === 'clear') return '0'
      if (action === 'delete') return prev.length > 1 ? prev.slice(0, -1) : '0'
      if (action === 'equals') {
        try {
          return String(
            eval(prev.replace(/[^0-9.+\-*/() ]/g, '')),
          )
        } catch {
          return 'Error'
        }
      }
      return prev === '0' || prev === 'Error' ? action : prev + action
    })
  }

  return (
    <div className="tool-body">
      <div
        className="result-box"
        id="calc-display"
        style={{
          textAlign: 'right',
          fontSize: '1.5rem',
          fontWeight: '700',
          minHeight: '60px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'flex-end',
          paddingRight: '0.5rem',
        }}
      >
        {current}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.6rem', marginTop: '1rem' }}>
        <button className="btn" data-action="clear" style={{ background: 'color-mix(in srgb, var(--danger) 14%, transparent)', color: 'var(--danger)' }} onClick={() => handlePress('clear')}>C</button>
        <button className="btn" data-action="delete" onClick={() => handlePress('delete')}>⌫</button>
        <button className="btn" data-action="/" onClick={() => handlePress('/')}>÷</button>
        <button className="btn" data-action="*" onClick={() => handlePress('*')}>×</button>
        <button className="btn" data-action="7" onClick={() => handlePress('7')}>7</button>
        <button className="btn" data-action="8" onClick={() => handlePress('8')}>8</button>
        <button className="btn" data-action="9" onClick={() => handlePress('9')}>9</button>
        <button className="btn" data-action="-" onClick={() => handlePress('-')}>−</button>
        <button className="btn" data-action="4" onClick={() => handlePress('4')}>4</button>
        <button className="btn" data-action="5" onClick={() => handlePress('5')}>5</button>
        <button className="btn" data-action="6" onClick={() => handlePress('6')}>6</button>
        <button className="btn" data-action="+" onClick={() => handlePress('+')}>+</button>
        <button className="btn" data-action="1" onClick={() => handlePress('1')}>1</button>
        <button className="btn" data-action="2" onClick={() => handlePress('2')}>2</button>
        <button className="btn" data-action="3" onClick={() => handlePress('3')}>3</button>
        <button className="btn" data-action="equals" style={{ background: 'var(--primary)', color: '#fff', gridColumn: 'span 2' }} onClick={() => handlePress('equals')}>
          =
        </button>
        <button className="btn" data-action="0" style={{ gridColumn: 'span 2' }} onClick={() => handlePress('0')}>
          0
        </button>
        <button className="btn" data-action="." onClick={() => handlePress('.')}>.</button>
      </div>
    </div>
  )
}
