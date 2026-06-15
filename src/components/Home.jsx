import React from 'react'

export default function Home({ onStart, onGuide }) {
  return (
    <div className="screen home-screen">
      <div className="home-hero">
        <div className="home-icon">🤟</div>
        <h1 className="home-title">LIBRAS<br />para Crianças!</h1>
        <p className="home-subtitle">
          Aprenda a Língua Brasileira de Sinais<br />
          de um jeito divertido e interativo!
        </p>
      </div>

      <div className="home-cards">
        <div className="info-card">
          <span className="info-card-icon">🎯</span>
          <div>
            <strong>15 sinais</strong>
            <p>Letras, números e palavras</p>
          </div>
        </div>
        <div className="info-card">
          <span className="info-card-icon">⭐</span>
          <div>
            <strong>Ganhe pontos</strong>
            <p>Acerte e suba no ranking!</p>
          </div>
        </div>
        <div className="info-card">
          <span className="info-card-icon">📖</span>
          <div>
            <strong>Aprenda</strong>
            <p>Explicação em cada resposta</p>
          </div>
        </div>
      </div>

      <div className="home-actions">
        <button className="btn btn-primary btn-large" onClick={onStart}>
          🚀 Começar o Quiz!
        </button>
        <button className="btn btn-secondary" onClick={onGuide}>
          📋 Guia do Professor
        </button>
      </div>

      <p className="home-tip">
        Desenvolvido por: Matheus Marques - matheuspadilha.m@gmail.com
      </p>
    </div>
  )
}
