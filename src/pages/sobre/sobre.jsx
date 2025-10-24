import Cabecalho from "../../components/cabecalho";
import "./sobre.scss";
import logo from "../../assets/logo.png"

export default function Sobre() {
  return (
    <div>
      <Cabecalho />

      <main>
        <div className="infos">
          <h1>SOBRE NÓS</h1>
          <p>
            Esta plataforma foi desenvolvida com o propósito de facilitar a sua
            vida e oferecer uma forma prática e intuitiva de entender melhor os
            custos reais do seu veículo. <br/> Aqui, você pode utilizar nossa
            calculadora inteligente para estimar seus gastos de forma simples e
            rápida — basta inserir as informações sobre o seu carro, como
            consumo, manutenção, impostos e outros detalhes que desejar
            acompanhar.
          </p>
          <br/>
          <p>
            Com base nos dados informados, o sistema ajudará você a visualizar o
            custo total de uso do seu automóvel, permitindo uma análise mais
            completa sobre quanto ele realmente representa no seu orçamento.
          </p>
          <br/>
          <p>
            Nosso objetivo é proporcionar mais transparência, controle e
            consciência financeira para que você possa tomar decisões mais
            informadas sobre o seu veículo.
          </p>
        </div>
        
        <div className="mencao">
          <img src={logo} alt="" />
          <p>Desenvolvido pelo aluno Rafael Porto da turma A</p>
        </div>
      </main>
    </div>
  );
}
