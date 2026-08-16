import React from 'react';

function Sobre() {
  return (
    <section className="page-container">
      <h2>Sobre Mim</h2>
      
      <div className="card">
        <h3>Minha Trajetória</h3>
        <p>
          Natural de Jurema/PE,após passar um breve tempo nas Forças Armadas, resolvi me aventurar no mundo tech. 
          Durante esses primeiros passos, sigo com meus estudos para desenvolver meus conhecimentos, 
          seguir na área e explorar as oportunidades que a tecnologia pode oferecer.
        </p>
      </div>

      <div className="card">
        <h3>Habilidades e Competências</h3>
        <p style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>Hard Skills:</p>
        <div className="tags-container" style={{ marginBottom: '20px' }}>
          <span className="tag">Python</span>
          <span className="tag">SQL</span>
          <span className="tag">Lógica de Programação</span>
        </div>

        <p style={{ color: 'var(--text-primary)', fontWeight: '600', marginBottom: '8px' }}>Soft Skills:</p>
        <ul className="feature-list">
          <li>Trabalho em equipe (coletivo)</li>
          <li>Comunicação assertiva e clara</li>
          <li>Disciplina militar aplicada aos estudos</li>
        </ul>
      </div>

      <div className="card">
        <h3>Áreas de Interesse</h3>
        <p>
          Tenho um grande interesse na área de <strong>Cibersegurança</strong>, focado em proteção de dados e sistemas. 
          Além disso, tenho flertado constantemente com as inovações no campo da <strong>Inteligência Artificial</strong> e a área de <strong>Engenharia de Software</strong>.
        </p>
      </div>
    </section>
  );
}

export default Sobre;