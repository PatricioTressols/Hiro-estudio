import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="nosotros">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2>Sobre Mí</h2>
            <p>
              Mi nombre es Cande, soy cordobesa , actualmente vivo en la ciudad
              de Buenos Aires desde 2017. Mi camino profesional comenzó en el
              cine y el diseño de indumentaria, pero la vida me llevó a
              descubrir un universo que me apasiona: la fotografía de
              arquitectura e interiorismo. Desde 2022, me dedico a capturar la
              esencia de los espacios, explorando la luz, las texturas y la
              composición para transmitir la identidad de cada proyecto. Además
              de la fotografía de espacios, también realiza retratos y
              fotografía de producto, buscando siempre una mirada estética que
              realce cada detalle. Mi enfoque combina sensibilidad y técnica,
              con el objetivo de crear imágenes que no solo documentan, sino que
              cuenten historias y generen sensaciones. Bienvenidos a mi
              portafolio, donde cada imagen refleja mi forma de ver el mundo.
            </p>
          </div>
          <div className="about-image">
            <img src="/assets/cande.jpg" alt="Cande - HIRO ESTUDIO" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
