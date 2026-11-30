import { useState } from 'react'
import {
  temasPrincipais,
  indicadores,
  conteudosGuia,
  listaLeis,
  canaisAjuda
} from './data/dados.js'
import Cabecalho from './components/Cabecalho.jsx'
import Sobre from './components/Sobre.jsx'
import Temas from './components/Temas.jsx'
import Dados from './components/Dados.jsx'
import Guia from './components/Guia.jsx'
import Leis from './components/Leis.jsx'
import CanaisAjuda from './components/CanaisAjuda.jsx'
import OndeDenunciar from './components/OndeDenunciar.jsx'
import ModalTema from './components/ModalTema.jsx'
import Rodape from './components/Rodape.jsx'

function App() {
  const [temaSelecionado, setTemaSelecionado] = useState(null)

  return (
    <div>
      <Cabecalho />

      <main className="container">
        <Sobre />
        <Temas temas={temasPrincipais} aoSelecionarTema={setTemaSelecionado} />
        <Dados indicadores={indicadores} />
        <Guia conteudos={conteudosGuia} />
        <Leis listaLeis={listaLeis} />
        <CanaisAjuda canais={canaisAjuda} />
        <OndeDenunciar />
      </main>

      <Rodape />

      <ModalTema
        tema={temaSelecionado}
        aoFechar={() => setTemaSelecionado(null)}
      />
    </div>
  )
}

export default App
