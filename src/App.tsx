import Home from './pages/home/Home'
import Saudacao from './pages/home/saudacao/Saudacao'
import Contador from './pages/home/contador/Contador'

function App() {
  return (
    <>
      <Home />
      <Saudacao nome="Bianca" mensagem="Bem-vinda ao seu Blog Pessoal com React!" />
      <Contador />
    </>
  )
}

export default App
