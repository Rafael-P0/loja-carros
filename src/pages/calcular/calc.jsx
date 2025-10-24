import "./calc.scss";
import "../../../public/global.scss";
import { Link } from "react-router";
import carro from "../../assets/carro.png";
import Cabecalho from "../../components/cabecalho";
import { useState } from "react";

export default function Calc() {
  const [valor, setValor] = useState();
  const [desconto, setDesconto] = useState();
  const [parcelas, setParcelas] = useState();
  const [calcular, setCalculo] = useState([]);

  function Calcular() {
    const v = parseFloat(valor);
    const d = parseFloat(desconto);
    const p = Number(parcelas);

    let resultado = (v - d) / p;
    setCalculo([resultado]);
  }

  return (
    <div>
      <Cabecalho />

      <main>
        <div className="conteiner">
          <div className="imagem-grande">
            <img src={carro} alt="" />
          </div>
          <div className="conteiner-calc">
            <h3>INFORMAÇÕES</h3>

            <label htmlFor="">VALOR DO CARRO</label>
            <input
              type="text"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="0,00"
            />

            <label htmlFor="">DESCONTO</label>
            <input
              type="text"
              value={desconto}
              onChange={(e) => setDesconto(e.target.value)}
              placeholder="0,00"
            />

            <label htmlFor="">QUANTIDADE DE PARCELAS</label>
            <input
              type="text"
              value={parcelas}
              onChange={(e) => setParcelas(e.target.value)}
              placeholder="0"
            />

            <button onClick={Calcular}>CALCULAR</button>

            <p>parcelas de R$ {calcular}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
