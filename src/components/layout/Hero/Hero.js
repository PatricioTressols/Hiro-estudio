import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <img
          src="/assets/logo-hiro-blanco.png"
          alt="HIRO ESTUDIO"
          className="hero-logo"
        />
        <h1>Bienvenidos a HIRO ESTUDIO</h1>
        <p>Creatividad y diseño en cada proyecto</p>
        <button className="cta-button">Ver Proyectos</button>
      </div>
    </section>
  );
};

export default Hero;
