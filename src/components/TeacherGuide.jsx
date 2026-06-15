import React from 'react'
import HandSign from './HandSign.jsx'
import { signs } from '../data/signs.js'

const TIP = [
  {
    icon: '🎯',
    title: 'Como usar o quiz',
    text: 'O quiz mostra um sinal em LIBRAS e apresenta 4 opções de resposta. A criança deve identificar o sinal correto. Após cada resposta, o aplicativo explica o sinal e dá uma dica de como realizá-lo.',
  },
  {
    icon: '🔢',
    title: 'Sequência recomendada',
    text: 'Comece pelos números (1 a 5), depois passe para as letras (A, B, L, S, V) e por último as palavras (OI, BOM, OBRIGADO, SIM, NÃO). Isso ajuda a construir o vocabulário progressivamente.',
  },
  {
    icon: '🤝',
    title: 'Pratique junto!',
    text: 'Faça os sinais junto com as crianças enquanto aprendem. Repetir o sinal com as mãos enquanto vê a imagem ajuda a memorizar muito mais rápido!',
  },
  {
    icon: '⭐',
    title: 'Sistema de pontos',
    text: 'Cada resposta correta vale 10 pontos. Uma sequência de 3 ou mais respostas corretas seguidas dá um bônus extra de 5 pontos. Isso incentiva a concentração e a persistência.',
  },
  {
    icon: '🔥',
    title: 'Sequência de acertos',
    text: 'O app mostra um indicador de sequência (🔥) quando a criança acerta 3 ou mais questões seguidas. Use isso para motivar a turma durante atividades coletivas!',
  },
  {
    icon: '♿',
    title: 'Importância do LIBRAS',
    text: 'LIBRAS é a língua natural da comunidade surda brasileira, reconhecida por lei desde 2002 (Lei nº 10.436). Ensinar LIBRAS promove inclusão, empatia e comunicação entre surdos e ouvintes.',
  },
]

export default function TeacherGuide({ onBack }) {
  const byCategory = signs.reduce((acc, s) => {
    if (!acc[s.categoria]) acc[s.categoria] = []
    acc[s.categoria].push(s)
    return acc
  }, {})

  return (
    <div className="screen guide-screen">
      <div className="guide-header">
        <button className="btn btn-ghost btn-back" onClick={onBack}>← Voltar</button>
        <h1>📋 Guia do Professor</h1>
        <p className="guide-subtitle">
          Tudo que você precisa saber para usar este aplicativo com sua turma.
        </p>
      </div>

      <section className="guide-section">
        <h2>O que é LIBRAS?</h2>
        <p>
          <strong>LIBRAS</strong> (Língua Brasileira de Sinais) é uma língua completa, com gramática própria,
          usada pela comunidade surda do Brasil. Ela não é uma versão "em sinais" do português —
          é uma língua independente e expressiva, capaz de comunicar qualquer ideia ou emoção.
          Ensinar LIBRAS para crianças ouvintes é um ato de inclusão e cidadania.
        </p>
      </section>

      <section className="guide-section">
        <h2>Dicas Pedagógicas</h2>
        <div className="tips-grid">
          {TIP.map((t, i) => (
            <div key={i} className="tip-card">
              <span className="tip-icon">{t.icon}</span>
              <div>
                <strong>{t.title}</strong>
                <p>{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="guide-section">
        <h2>Sinais do Quiz</h2>
        <p className="guide-note">
          Abaixo estão todos os sinais abordados no quiz, com descrição e instrução de como realizá-los.
        </p>

        {Object.entries(byCategory).map(([cat, items]) => (
          <div key={cat} className="guide-category">
            <h3 className="guide-cat-title">{cat}</h3>
            <div className="guide-signs-grid">
              {items.map(sign => (
                <div key={sign.id} className="guide-sign-card">
                  <div className="guide-sign-img">
                    <HandSign signId={sign.id} size={120} />
                  </div>
                  <div className="guide-sign-info">
                    <strong className="guide-sign-name">{sign.sinal}</strong>
                    <p className="guide-sign-desc">{sign.descricao}</p>
                    <p className="guide-sign-how"><strong>Como fazer:</strong> {sign.instrucao}</p>
                    <p className="guide-sign-tip">💡 {sign.curiosidade}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="guide-section guide-resources">
        <h2>Recursos Adicionais</h2>
        <ul>
          <li>📱 <strong>ProDeaf</strong> — aplicativo de tradução de LIBRAS para smartphone</li>
          <li>🌐 <strong>Portal do MEC</strong> — materiais didáticos de LIBRAS para educação básica</li>
          <li>📚 <strong>Dicionário de LIBRAS</strong> — disponível no YouTube com vídeos de cada sinal</li>
          <li>🏫 <strong>INES</strong> — Instituto Nacional de Educação de Surdos, referência em materiais pedagógicos</li>
        </ul>
      </section>

      <div className="guide-footer">
        <button className="btn btn-primary btn-large" onClick={onBack}>
          🚀 Ir para o Quiz
        </button>
      </div>
    </div>
  )
}
