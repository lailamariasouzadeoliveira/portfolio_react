import React, { useState } from 'react';
import '../styles/Header.css';

export default function Header() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark-theme');
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`header ${isDark ? 'dark' : ''}`}>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <h1 className="logo">Laíla Maria</h1>
            <ul className="nav-links">
              <li><a onClick={() => scrollToSection('sobre')}>Sobre</a></li>
              <li><a onClick={() => scrollToSection('projetos')}>Projetos</a></li>
              <li><a onClick={() => scrollToSection('contato')}>Contato</a></li>
              <li>
                <button className="btn-tema" onClick={toggleTheme}>
                  {isDark ? 'Claro' : 'Escuro'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
