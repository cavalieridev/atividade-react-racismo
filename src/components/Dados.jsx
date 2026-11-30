import { useState } from 'react'

function Dados({ indicadores }) {
  const [filtro, setFiltro] = useState('todos')

  const indicadoresFiltrados =
    filtro === 'todos'
      ? indicadores
      : indicadores.filter((item) => item.tema === filtro)

  return (
    <section id="dados" className="secao">
      <h2>Dados sobre Preconceito no Brasil</h2>
      <p>Filtre os indicadores por tema para visualizar os números registrados em pesquisas públicas.</p>

      <div className="filtros">
        <button
          type="button"
          className={filtro === 'todos' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setFiltro('todos')}
        >
          Todos
        </button>
        <button
          type="button"
          className={filtro === 'racismo' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setFiltro('racismo')}
        >
          Racismo
        </button>
        <button
          type="button"
          className={filtro === 'misoginia' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setFiltro('misoginia')}
        >
          Misoginia
        </button>
        <button
          type="button"
          className={filtro === 'transfobia' ? 'botao-filtro ativo' : 'botao-filtro'}
          onClick={() => setFiltro('transfobia')}
        >
          Transfobia
        </button>
      </div>

      <div className="lista-dados">
        {indicadoresFiltrados.map((item) => (
          <div key={item.id} className="item-dado">
            <div className="dado-cabecalho">
              <span>{item.titulo}</span>
              <strong>{item.textoValor}</strong>
            </div>
            <div className="barra-fundo">
              <div
                className="barra-preenchida"
                style={{ width: `${item.porcentagem}%` }}
              ></div>
            </div>
            <div className="fonte-dado">Fonte: {item.fonte}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Dados
