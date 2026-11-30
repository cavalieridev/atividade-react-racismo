function Temas({ temas, aoSelecionarTema }) {
  return (
    <section id="temas" className="secao">
      <h2>Temas Principais</h2>
      <p>Clique em um dos temas abaixo para ver exemplos práticos e saber como agir.</p>

      <div className="grade-temas">
        {temas.map((tema) => (
          <div key={tema.id} className="cartao-tema">
            <div>
              <h3>{tema.titulo}</h3>
              <div className="numero-destaque">{tema.numero}</div>
              <p className="texto-menor">{tema.resumo}</p>
            </div>
            <button
              type="button"
              className="botao-simples"
              onClick={() => aoSelecionarTema(tema)}
            >
              Ver detalhes
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Temas
