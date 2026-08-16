import React from 'react';
import ouroCachacaCover from '../assets/ouro-e-cachaca-cover.jpg';

function Portfolio() {
  return (
    <section className="page-container">
      <h2>Meu Portfólio</h2>
      <p style={{ marginBottom: '32px' }}>Confira alguns dos projetos desenvolvidos durante minha jornada no CIn-UFPE:</p>

      <div className="card">
        <h3>Cofre Digital em FPGA (Altera DE2-115)</h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem' }}><strong>Disciplina:</strong> Sistemas Digitais</p>
        
        <div className="tags-container">
          <span className="tag">Hardware</span>
          <span className="tag">FPGA</span>
          <span className="tag">Máquina de Estados Finitos</span>
        </div>

        <p style={{ marginTop: '16px' }}>
          Mecanismo de segurança baseado em Máquina de Estados Finitos, implementado e validado fisicamente na placa.
        </p>
        
        <h4 style={{ marginTop: '24px' }}>Destaques:</h4>
        <ul className="feature-list">
          <li><strong>Interface Interativa:</strong> Inserção sequencial de senha (4 dígitos) via push buttons da placa.</li>
          <li><strong>Feedback Visual:</strong> Exibe a senha em displays de 7 segmentos.</li>
          <li><strong>Validação Temporizada:</strong> Aprovação ou reprovação sincronizada ao clock (50 MHz), acionando LEDs verdes ou vermelhos com timers específicos.</li>
        </ul>
        
        <a href="https://github.com/J-lucas706/Projeto-de-Sistemas-Digitais-CIN-UFPE-" target="_blank" rel="noopener noreferrer" className="btn-primary">
          Acessar Repositório
        </a>
      </div>

      <div className="card">
        <h3>Revis.AI</h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem' }}><strong>Disciplina:</strong>  Concepção de Artefatos Digitais</p>
        
        <div className="tags-container">
          <span className="tag">prototipagem</span>
          
        </div>

        <p style={{ marginTop: '16px' }}>
          Uma extensão para extração de dados de documentos com diversos recursos de IA para corrigir erros e buscar dados 
        </p>
        
        <h4 style={{ marginTop: '24px' }}>Destaques:</h4>
        <ul className="feature-list">
          <li><strong>Interface minimalista:</strong> Organizado para não possuir muita poluição visual </li>
          <li><strong>Diversas ferramentas:</strong> Desenvolvido para diversos tipos de demandas </li>
          <li><strong>Conforto:</strong> Pouco esforço para o usuário </li>
        </ul>
        
      </div>

      <div className="card">
        <img
          src={ouroCachacaCover}
          alt="Capa do jogo Ouro e Cachaça, mostrando o boteco do Mateus com um personagem folclórico atrás do balcão"
          className="card-cover"
        />
        <h3>Ouro e cachaça</h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem' }}><strong>Disciplina:</strong> Introdução à Programação (IP)</p>
        
        <div className="tags-container">
          <span className="tag">Python</span>
          <span className="tag">Pygame</span>
          <span className="tag">Game Design</span>
        </div>

        <p style={{ marginTop: '16px' }}>
          Jogo de cartas que mistura mecânicas de roguelike, TCG e terror psicológico, fortemente baseado nas lendas do nosso folclore.
        </p>
        
        <h4 style={{ marginTop: '24px' }}>Destaques:</h4>
        <ul className="feature-list">
          <li><strong>Combate Temático:</strong> A vida é medida em copos de shot e o dano em tampinhas.</li>
          <li><strong>Exploração Roguelike:</strong> Mapas procedurais com bosses folclóricos e eventos de baralho.</li>
          <li><strong>Direção de Arte:</strong> Pixel Art inspirada na estética rústica da xilogravura nordestina.</li>
          <li><strong>Fluxo Completo:</strong> Desenvolvimento full-stack da engine, incluindo roteiro e trilha sonora.</li>
        </ul>

        <a href="https://github.com/cesadev/Ouro-e-cachaca" target="_blank" rel="noopener noreferrer" className="btn-primary">
          Acessar Repositório
        </a>
      </div>
    </section>
  );
}

export default Portfolio;