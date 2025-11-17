import React from "react";
import "./App.css";
import Header from "./components/layout/Header/Header";
import Hero from "./components/layout/Hero/Hero";
import About from "./components/layout/About/About";
import Blog from "./components/Blog/Blog";

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Blog />
    </div>
  );
}

export default App;
