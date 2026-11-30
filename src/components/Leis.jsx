function Leis({ listaLeis }) {
  return (
    <section id="leis" className="secao">
      <h2>Leis e Direitos no Brasil</h2>
      <p>Principais normas que protegem vítimas de discriminação e violência no país.</p>

      <div className="grade-leis">
        {listaLeis.map((lei, index) => (
          <div key={index} className="cartao-lei">
            <h3>{lei.nome}</h3>
            <p>{lei.resumo}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Leis
