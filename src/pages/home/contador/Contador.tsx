import { useState } from 'react'

function Contador() {
  const [contador, setContador] = useState(0)

  return (
    <div style={{
      backgroundColor: '#f0fdf4',
      border: '1px solid #bbf7d0',
      borderRadius: '0.875rem',
      padding: '2rem',
      maxWidth: '500px',
      margin: '2rem auto',
      fontFamily: 'Segoe UI, sans-serif',
      textAlign: 'center'
    }}>
      <h2 style={{ color: '#15803d', marginBottom: '1rem' }}>
        Contador com Hook useState
      </h2>
      <p style={{ fontSize: '3rem', fontWeight: 'bold', color: '#166534', margin: '1rem 0' }}>
        {contador}
      </p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button
          onClick={() => setContador(contador - 1)}
          style={{
            backgroundColor: '#ef4444',
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            padding: '0.6rem 1.5rem',
            fontSize: '1.2rem',
            cursor: 'pointer'
          }}
        >
          −
        </button>
        <button
          onClick={() => setContador(0)}
          style={{
            backgroundColor: '#6b7280',
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            padding: '0.6rem 1.5rem',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
        <button
          onClick={() => setContador(contador + 1)}
          style={{
            backgroundColor: '#22c55e',
            color: '#fff',
            border: 'none',
            borderRadius: '0.5rem',
            padding: '0.6rem 1.5rem',
            fontSize: '1.2rem',
            cursor: 'pointer'
          }}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default Contador
