import { useState } from 'react'
function App() {
  const [variavelnumero1, setNumero1] = useState('')
  const [variavelnumero2, setNumero2] = useState('')
  const [variavelnumero3, setNumero3] = useState('')
  const [variavelnumero4, setNumero4] = useState('')
  const [variavelnumero5, setNumero5] = useState('')
  
function calcularVelocidadeMedia() {
  const distanciaPercorrida = variavelnumero2 - variavelnumero1
  const tempoGasto = variavelnumero4 - variavelnumero3
  const velocidadeMedia = distanciaPercorrida / tempoGasto
  setNumero5(velocidadeMedia)
}
  return (
    <>


      <fieldset>
        <legend>DADOS DE ENTRADA</legend>
        <h1>Digite numero entrada</h1>
      <label> Distância inicial: </label>
        <input
          type="number"
          value={variavelnumero1}
          onChange={(e) => setNumero1(Number(e.target.value))}
          placeholder="Digite numero"
          required/> km

          <br />

      <label> Distância final: </label>
        <input
          type="number"
          value={variavelnumero2}
          onChange={(e) => setNumero2(Number(e.target.value))}
          placeholder="Digite numero"
          required/> km

          <br />

      <label> Tempo inicial: </label>
        <input
          type="number"
          value={variavelnumero3}
          onChange={(e) => setNumero3(Number(e.target.value))}
          placeholder="Digite numero"
          required/> hora

          <br />

      <label> Tempo final: </label>
        <input
          type="number"
          value={variavelnumero4}
          onChange={(e) => setNumero4(Number(e.target.value))}
          placeholder="Digite numero"
          required/> hora

          <br />

                  <button onClick={calcularVelocidadeMedia}>
          Calcular
        </button>

      </fieldset>



      <fieldset>
        <legend>DADOS DE SAIDA</legend>
        <p>Distância inicial: {variavelnumero1  || 'nenhum'} unidade </p>
        <p>Distância final: {variavelnumero2  || 'nenhum'} unidade </p>
        <p>Tempo inicial: {variavelnumero3  || 'nenhum'} unidade </p>
        <p>Tempo final: {variavelnumero4  || 'nenhum'} unidade </p>
        <p>Velocidade média: {variavelnumero5  || 'nenhum'} unidade </p>
      </fieldset>
    </>

    
  )
}
export default App


