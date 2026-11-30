function Cabecalho() {
  return (
    <header className="topo">
      <div className="topo-conteudo">
        <div className="nome-site">Portal Respeito</div>
        <nav className="menu">
          <a href="#sobre">Início</a>
          <a href="#temas">Temas</a>
          <a href="#dados">Dados</a>
          <a href="#guia">Guia</a>
          <a href="#leis">Leis</a>
          <a href="#canais" className="botao-ajuda">
            Canais de Ajuda
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
