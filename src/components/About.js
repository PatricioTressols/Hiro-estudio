import React from "react";
import "../styles/About.css";
import candeFoto from "../assets/cande.jpg";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <h2>Sobre Mí</h2>
          <div className="about-text">
            <p>
              Mi nombre es Cande, soy cordobesa, actualmente vivo en la ciudad
              de Buenos Aires desde 2017. Mi camino profesional comenzó en el
              cine y el diseño de indumentaria, pero la vida me llevó a
              descubrir un universo que me apasiona: la fotografía de
              arquitectura e interiorismo.
            </p>
            <p>
              Desde 2022, me dedico a capturar la esencia de los espacios,
              explorando la luz, las texturas y la composición para transmitir
              la identidad de cada proyecto. Además de la fotografía de
              espacios, también realizo retratos y fotografía de producto,
              buscando siempre una mirada estética que realce cada detalle.
            </p>
            <p>
              Mi enfoque combina sensibilidad y técnica, con el objetivo de
              crear imágenes que no solo documentan, sino que cuentan historias
              y generan sensaciones. Bienvenidos a mi portafolio, donde cada
              imagen refleja mi forma de ver el mundo.
            </p>
          </div>
        </div>
        <div className="about-image">
          <img
            src={candeFoto}
            alt="Cande fotografiando"
            className="profile-photo"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
