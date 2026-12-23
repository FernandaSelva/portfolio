import { FolderCode, UserRound } from 'lucide-react';
import "./App.css";
import About from "./components/about/About.jsx";

function App() {
  return (
    <>
  <section className="hero" id="titulo">

  <div className="hero-content">
    <p className="apresentacao">olá, eu sou</p>
    <h1>Fernanda Selva</h1>
    <p className='resumo'>
      Desenvolvedora em construção, apaixonada por tecnologia
      e sempre em busca de novos desafios.
    </p>
    <p className="hero-tags">FRONT-END · MOBILE · FULL STACK EM EVOLUÇÃO</p>
    <div className="hero-buttons">

    <a href="#projetos" className="btn-primary">
      <FolderCode size={18} />
      Conheça meus projetos
    </a>

    <a href="#sobre" className="btn-secondary">
      <UserRound size={18} />
      Sobre mim
    </a>

  </div>

  <div className="hero-visual">
    ✦
  </div>

  
  </div>

</section>
<About/>
</>
    
  );
}

export default App;

