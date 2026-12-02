import { useCallback, useState } from "react";

import About from "../components/About";
import FeaturedRugs from "../components/FeatureRugs";
import Hero from "../components/Hero";
import IntroAnimation from "../components/IntroAnimation/IntroAnimation";

// Evita repetir la intro al volver a Home desde otra ruta.
let introYaVista = false;

const Home = () => {
  const [mostrarIntro, setMostrarIntro] = useState(!introYaVista);
  const [iniciarHero, setIniciarHero] = useState(introYaVista);

  const finalizarIntro = useCallback(() => {
    introYaVista = true;
    setMostrarIntro(false);
    setIniciarHero(true);
  }, []);

  return (
    <main>
      {mostrarIntro && (
        <IntroAnimation onFinalizar={finalizarIntro} />
      )}

      <Hero iniciarAnimacion={iniciarHero} />
      <About />
      <FeaturedRugs />
    </main>
  );
};

export default Home;