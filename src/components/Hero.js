import React from "react";
import "../styles/Hero.css";
import logoHero from "../assets/logo-hiro-blanco.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <img src={logoHero} alt="Hiro Estudio" className="hero-logo" />
        <h1>HIRO ESTUDIO</h1>
        <p className="hero-subtitle">Diseño & Desarrollo con Propósito</p>
        <p className="hero-description">
          Creamos experiencias digitales únicas que conectan marcas con su
          audiencia a través del diseño estratégico y desarrollo innovador.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Ver Proyectos</button>
          <button className="btn-secondary">Contactar</button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="placeholder-image">
          <span>Imagen destacada</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
