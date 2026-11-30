import { useState } from 'react'

function OndeDenunciar() {
  const [tipoCaso, setTipoCaso] = useState('racismo')
  const [localCaso, setLocalCaso] = useState('presencial')
  const [urgencia, setUrgencia] = useState('nao')
  const [orientacao, setOrientacao] = useState(null)

  function gerarOrientacao(event) {
    event.preventDefault()

    if (urgencia === 'sim') {
      setOrientacao({
        canal: 'Ligue imediatamente para a Polícia Militar (190)',
        detalhe:
          'Se houver risco imediato, agressão em andamento ou ameaça direta, priorize sua segurança física e acione o 190. Depois, registre boletim de ocorrência.'
      })
      return
    }

    if (localCaso === 'internet') {
      setOrientacao({
        canal: 'Delegacia de Crimes Cibernéticos, Disque 100 e SaferNet',
        detalhe:
          'Tire prints da tela inteira mostrando data, horário e o endereço do perfil agressor. Evite apagar a conversa e registre o boletim de ocorrência.'
      })
      return
    }

    if (tipoCaso === 'misoginia') {
      setOrientacao({
        canal: 'Ligue 180 e procure uma Delegacia da Mulher (DEAM)',
        detalhe:
          'O Ligue 180 funciona 24 horas e orienta sobre medidas protetivas, acolhimento e registro de ocorrência.'
      })
      return
    }

    if (tipoCaso === 'transfobia') {
      setOrientacao({
        canal: 'Disque 100 e Delegacia de Polícia Civil',
        detalhe:
          'Informe na delegacia que o fato se trata de crime de transfobia, equiparado ao racismo pelo STF. Guarde provas e contatos de testemunhas.'
      })
      return
    }

    setOrientacao({
      canal: 'Disque 100 e Delegacia Especializada em Crimes Raciais',
      detalhe:
        'Anote todos os detalhes do ocorrido, peça contato de testemunhas e registre boletim de ocorrência. Você também pode procurar a Defensoria Pública.'
    })
  }

  return (
    <section id="orientador" className="secao">
      <h2>Onde Denunciar?</h2>
      <p>Selecione as opções abaixo para receber uma orientação rápida sobre qual canal procurar.</p>

      <form className="formulario-orientador" onSubmit={gerarOrientacao}>
        <div className="campo">
          <label htmlFor="tipoCaso">Qual foi o tipo de situação?</label>
          <select
            id="tipoCaso"
            value={tipoCaso}
            onChange={(e) => setTipoCaso(e.target.value)}
          >
            <option value="racismo">Racismo ou injúria racial</option>
            <option value="misoginia">Misoginia ou violência contra a mulher</option>
            <option value="transfobia">Transfobia</option>
          </select>
        </div>

        <div className="campo">
          <label htmlFor="localCaso">Onde aconteceu?</label>
          <select
            id="localCaso"
            value={localCaso}
            onChange={(e) => setLocalCaso(e.target.value)}
          >
            <option value="presencial">Em local físico (rua, trabalho, loja, escola)</option>
            <option value="internet">Na internet (redes sociais, mensagens, sites)</option>
          </select>
        </div>

        <div className="campo">
          <label htmlFor="urgencia">Existe risco imediato ou agressão acontecendo agora?</label>
          <select
            id="urgencia"
            value={urgencia}
            onChange={(e) => setUrgencia(e.target.value)}
          >
            <option value="nao">Não, aconteceu anteriormente</option>
            <option value="sim">Sim, é uma emergência agora</option>
          </select>
        </div>

        <div>
          <button type="submit" className="botao-simples">
            Ver orientação
          </button>
        </div>
      </form>

      {orientacao && (
        <div className="resultado-orientador">
          <h3>{orientacao.canal}</h3>
          <p>{orientacao.detalhe}</p>
        </div>
      )}
    </section>
  )
}

export default OndeDenunciar
