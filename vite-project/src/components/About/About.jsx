import "./About.css";
import fotoFernanda from "../../assets/perfil2.png";

function About() {
  return (
    <section className="about" id="sobre">
      <div className="about-header">
        <p className="about-label">UM POUCO SOBRE MIM</p>

        <h2>
          Além do código,
          <span> existe uma história.</span>
        </h2>

        <p className="about-intro">
          Entre descobertas, desafios e novas possibilidades, estou construindo
          meu caminho no mundo da tecnologia.
        </p>
      </div>

      <div className="about-content">
        <div className="about-story">
          <span className="about-number">01 / MINHA HISTÓRIA</span>

          <h3>De uma curiosidade antiga a uma escolha de carreira.</h3>
          <img
            src={fotoFernanda}
            alt="Fernanda Selva"
            className="about-photo"
          />

          <p>
            Minha relação com a tecnologia começou cedo. Sempre fui curiosa e
            gostava de descobrir o que existia por trás das coisas.
          </p>

          <p>
            Meu primeiro contato com a programação aconteceu durante o curso
            técnico em Automação Industrial. Mais tarde, percebi que queria
            explorar esse universo cada vez mais e decidi investir na área de
            tecnologia.
          </p>

          <p>
            Hoje, sigo aprendendo, desenvolvendo projetos e descobrindo novas
            possibilidades através do código.
          </p>
        </div>

        <div className="about-cards">
          <article className="about-card">
            <span>01</span>
            <h3>Leitora</h3>
            <p>
              Suspense, romance e histórias com reviravoltas que me deixam
              pensando por dias.
            </p>
          </article>

          <article className="about-card">
            <span>02</span>
            <h3>Criatividade</h3>
            <p>
              Amo crochê e trabalhos manuais. Criar com as mãos também faz parte
              de mim.
            </p>
          </article>

          <article className="about-card">
            <span>03</span>
            <h3>Team Marvel</h3>
            <p>
              Filmes, universos diferentes e boas histórias. Sim, sou do time
              Marvel!
            </p>
          </article>

          <article className="about-card">
            <span>04</span>
            <h3>Pet lover</h3>
            <p>
              Amo animais e tenho um companheiro de quatro patas que faz parte
              da minha vida.
            </p>
          </article>
        </div>
      </div>

      <div className="about-highlight">
        <p>MEU MOMENTO ATUAL</p>
        <h3>Descoberta. Evolução. Coragem.</h3>
        <span>
          Nem sempre tenho certeza de onde vou chegar, mas tenho vontade de
          descobrir até onde posso ir.
        </span>
      </div>
    </section>
  );
}

export default About;
