import React from 'react';

function Home() {
  return (
    <section className="page-container">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Seja bem vindo!</h1>
        <h1>Eu sou João Lucas B. Silva</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--accent-color)', fontWeight: '500' }}>
          Desenvolvedor em Formação | Sistemas de Informação
        </p>
      </div>

      <div className="card">
        <h3>Quem eu sou?</h3>
        <p>Um extrovertido com ambição de viver carreira internacional, gosto de filosofia, conteúdo nerd e uma boa noite de jogos </p>
      </div>
      
      <div className="card">
        <h3>Resumo Acadêmico</h3>
        <p><strong>Instituição:</strong> Centro de Informática (CIn) - UFPE</p>
        <p><strong>Período Atual:</strong> 2º Período</p>
      </div>

      <div className="card">
        <h3>Conecte-se Comigo</h3>
        <ul className="feature-list" style={{ listStyleType: 'none', padding: 0 }}>
          <li style={{ marginBottom: '12px' }}>
            📧 <strong>Email:</strong> <a href="mailto:j.lucasoffice706@gmail.com">j.lucasoffice706@gmail.com</a>
          </li>
          <li style={{ marginBottom: '12px' }}>
            💻 <strong>GitHub:</strong> <a href="https://github.com/J-lucas706" target="_blank" rel="noopener noreferrer">https://github.com/J-lucas706</a>
          </li>
          <li>
            🔗 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/joão-lucas-bezerra-silva-b4b512427" target="_blank" rel="noopener noreferrer">www.linkedin.com/in/joão-lucas-bezerra-silva-b4b512427</a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Home;