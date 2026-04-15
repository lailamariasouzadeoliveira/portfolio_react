import React from 'react';
import '../styles/About.css';

export default function About() {
  return (
    <section id="sobre" className="sobre">
      <div className="container">
        <h3>Sobre Mim</h3>
        <div className="sobre-content">
          <div className="sobre-text">
            <p>Sou uma estudante apaixonada por tecnologia, especialmente por desenvolvimento web e Inteligência Artificial. Estou em busca de oportunidades para aplicar meus conhecimentos em projetos reais que façam diferença.</p>
            <p>Meu foco atual é em desenvolvimento web com as tecnologias fundamentais: HTML5 semântico, CSS3 responsivo e JavaScript moderno. Acredito que dominar essas bases é essencial para se tornar uma desenvolvedora excepcional.</p>
            
            <h4>Habilidades Principais</h4>
            <div className="skills">
              <span className="skill">HTML5</span>
              <span className="skill">CSS3</span>
              <span className="skill">JavaScript</span>
            </div>
          </div>
          <div className="sobre-info">
            <div className="info-box">
              <h4>Formação</h4>
              <div className="experience">
                <div className="experience-item">
                  <p className="experience-title">Tecnólogo em Sistemas para Internet</p>
                  <p className="experience-company">Estudante</p>
                  <p className="experience-date">Em andamento</p>
                </div>
              </div>
            </div>
            <div className="info-box">
              <h4>Interesses</h4>
              <ul className="interests">
                <li>✓ Desenvolvimento Web</li>
                <li>✓ Inteligência Artificial</li>
                <li>✓ Soluções Tecnológicas</li>
                <li>✓ Educação Digital</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
