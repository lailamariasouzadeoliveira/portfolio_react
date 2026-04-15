import React from 'react';
import ProjectCard from './ProjectCard';
import '../styles/ProjectsSection.css';

export default function ProjectsSection() {
  // Array de objetos com dados dos projetos
  const meusProjetos = [
    {
      id: 1,
      titulo: 'Sistema de Gestão Educacional',
      descricao: 'Projeto voltado para a educação com foco na criação de boletins, emissão de declarações e certificados, além do controle de faltas de professores e alunos.',
      tecnologias: ['HTML5', 'CSS3', 'JavaScript'],
      link: 'https://github.com/laila-maria/sistema-educacional'
    },
    {
      id: 2,
      titulo: 'Portfólio Profissional',
      descricao: 'Portfólio responsivo desenvolvido com React, apresentando meus projetos e habilidades em desenvolvimento web com design minimalista moderno.',
      tecnologias: ['React', 'Vite', 'CSS3'],
      link: 'https://github.com/laila-maria/portfolio-react'
    },
    {
      id: 3,
      titulo: 'Aplicação de Tarefas',
      descricao: 'Aplicação web para gerenciamento de tarefas com funcionalidades de criar, editar, deletar e marcar tarefas como concluídas.',
      tecnologias: ['React', 'JavaScript', 'LocalStorage'],
      link: 'https://github.com/laila-maria/app-tarefas'
    },
    {
      id: 4,
      titulo: 'Calculadora Avançada',
      descricao: 'Calculadora interativa com suporte a operações básicas e avançadas, desenvolvida com JavaScript puro e interface responsiva.',
      tecnologias: ['JavaScript', 'HTML5', 'CSS3'],
      link: 'https://github.com/laila-maria/calculadora-avancada'
    }
  ];

  return (
    <section id="projetos" className="projetos">
      <div className="container">
        <h3>Meus Projetos</h3>
        <div className="projetos-container">
          {meusProjetos.map((projeto) => (
            <ProjectCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </div>
    </section>
  );
}
