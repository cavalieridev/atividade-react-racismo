function CanaisAjuda({ canais }) {
  return (
    <section id="canais" className="secao">
      <h2>Canais Oficiais de Ajuda</h2>
      <p>Serviços gratuitos para denúncia, orientação e atendimento emergencial.</p>

      <div className="grade-canais">
        {canais.map((canal, index) => (
          <div key={index} className="cartao-canal">
            <h3>{canal.nome}</h3>
            <div className="telefone-canal">{canal.numero}</div>
            <p className="texto-menor">{canal.detalhe}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CanaisAjuda
