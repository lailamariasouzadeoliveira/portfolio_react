import React, { useState } from 'react';
import '../styles/Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ nome: '', msg: '' });
  const [mensagem, setMensagem] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nome && formData.msg) {
      setMensagem('Mensagem enviada com sucesso! ✓');
      setFormData({ nome: '', msg: '' });
      setTimeout(() => setMensagem(''), 3000);
    }
  };

  return (
    <section id="contato" className="contato">
      <div className="container">
        <h3>Entre em Contato</h3>
        <div className="contato-content">
          <form className="formulario" onSubmit={handleSubmit}>
            <div className="campo">
              <label htmlFor="nome">Nome:</label>
              <input 
                type="text" 
                id="nome" 
                name="nome" 
                value={formData.nome}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="campo">
              <label htmlFor="msg">Mensagem:</label>
              <textarea 
                id="msg" 
                name="msg" 
                rows="5" 
                value={formData.msg}
                onChange={handleChange}
                required 
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Enviar Mensagem</button>
          </form>

          {mensagem && <div className="success-message">{mensagem}</div>}

          {/* Social Links */}
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c2.6-.4 5.5-2 5.5-7A5.7 5.7 0 0 0 20 4.97a5.7 5.7 0 0 0-7.5 0A5.7 5.7 0 0 0 5 4.97a5.7 5.7 0 0 0-1 3.8A5.7 5.7 0 0 0 9 18c-1 .7-2 1.5-2 3v4"></path><path d="M9 18c-4.6 0-5-2-7-7"></path></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
