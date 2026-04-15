import React from 'react';
import '../styles/ProjectCard.css';

export default function ProjectCard({ projeto }) {
  return (
    <div className="card-projeto">
      <div className="line-accent"></div>
      <h4>{projeto.titulo}</h4>
      <p>{projeto.descricao}</p>
      
      <div className="project-tags">
        {projeto.tecnologias.map((tech, index) => (
          <span key={index} className="project-tag">{tech}</span>
        ))}
      </div>
      
      <a href={projeto.link} target="_blank" rel="noopener noreferrer" className="project-link">
        Ver no GitHub →
      </a>
    </div>
  );
}
