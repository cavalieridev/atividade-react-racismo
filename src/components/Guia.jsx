import { useState } from 'react'

function Guia({ conteudos }) {
  const [abaAtiva, setAbaAtiva] = useState('racismo')
  const atual = conteudos[abaAtiva]

  return (
    <section id="guia" className="secao">
      <h2>Guia Educativo</h2>
      <p>Escolha um assunto para entender o que caracteriza o preconceito e o que fazer em cada caso.</p>

      <div className="abas">
        <button
          type="button"
          className={abaAtiva === 'racismo' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setAbaAtiva('racismo')}
        >
          Racismo
        </button>
        <button
          type="button"
          className={abaAtiva === 'misoginia' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setAbaAtiva('misoginia')}
        >
          Misoginia
        </button>
        <button
          type="button"
          className={abaAtiva === 'transfobia' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setAbaAtiva('transfobia')}
        >
          Transfobia
        </button>
      </div>

      <div className="caixa-guia">
        <h3>{atual.titulo}</h3>
        <p>{atual.oQueE}</p>
        <ul className="lista-simples">
          {atual.passos.map((passo, index) => (
            <li key={index}>{passo}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Guia
