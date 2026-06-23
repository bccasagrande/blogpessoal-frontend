interface SaudacaoProps {
  nome: string
  mensagem: string
}

function Saudacao({ nome, mensagem }: SaudacaoProps) {
  return (
    <div style={{
      backgroundColor: '#eff6ff',
      border: '1px solid #bfdbfe',
      borderRadius: '0.875rem',
      padding: '2rem',
      maxWidth: '500px',
      margin: '2rem auto',
      fontFamily: 'Segoe UI, sans-serif'
    }}>
      <h2 style={{ color: '#1d4ed8', marginBottom: '0.5rem' }}>
        Olá, {nome}! 👋
      </h2>
      <p style={{ color: '#475569', fontSize: '1.1rem' }}>
        {mensagem}
      </p>
    </div>
  )
}

export default Saudacao
