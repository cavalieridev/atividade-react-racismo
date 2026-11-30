function ModalTema({ tema, aoFechar }) {
  if (!tema) {
    return null
  }

  return (
    <div className="fundo-modal" onClick={aoFechar}>
      <div className="caixa-modal" onClick={(e) => e.stopPropagation()}>
        <h3>{tema.titulo}</h3>
        <p>{tema.descricao}</p>

        <h4>Exemplos comuns</h4>
        <ul className="lista-simples">
          {tema.exemplos.map((exemplo, index) => (
            <li key={index}>{exemplo}</li>
          ))}
        </ul>

        <h4>Como agir</h4>
        <p>{tema.comoAgir}</p>

        <button type="button" className="botao-simples" onClick={aoFechar}>
          Fechar
        </button>
      </div>
    </div>
  )
}

export default ModalTema
