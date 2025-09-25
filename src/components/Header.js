import React from "react";
import "../styles/Header.css";
import logoHeader from "../assets/logo-hiro-negro.png";

function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">
          <img src={logoHeader} alt="Hiro Estudio" className="logo-image" />
          <span className="logo-text">HIRO ESTUDIO</span>
        </div>
        <ul className="nav-list">
          <li>
            <a href="#home">Inicio</a>
          </li>
          <li>
            <a href="#about">Sobre Nosotros</a>
          </li>
          <li>
            <a href="#blog">Blog</a>
          </li>
          <li>
            <a href="#portfolio">Portafolio</a>
          </li>
          <li>
            <a href="#contact">Contacto</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
