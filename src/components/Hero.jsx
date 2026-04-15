import React from 'react';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="profile-image">
            <img src="/perfil.jpg" alt="Foto de perfil de Laíla Maria" />
          </div>
          <h2>Graduando Sistemas para Internet</h2>
          <p className="hero-description">
            Sou estudante do curso Tecnólogo em Sistemas para Internet, com grande interesse em desenvolvimento web, Inteligência Artificial e na criação de soluções tecnológicas que facilitem o dia a dia das pessoas. Tenho entusiasmo pela área de IA e, atualmente, estou desenvolvendo um projeto voltado para a educação, com foco na criação de boletins, emissão de declarações e certificados, além do controle de faltas de professores e alunos.
          </p>
          <div className="hero-buttons">
            <a href="#contato" className="btn btn-primary">Entrar em Contato</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Ver GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
