import React from 'react'

function getStars(score, total) {
  const pct = score / (total * 10)
  if (pct >= 0.9) return 3
  if (pct >= 0.6) return 2
  if (pct > 0)    return 1
  return 0
}

function getMessage(stars) {
  if (stars === 3) return { emoji: '🏆', text: 'Parabéns! Você é um mestre em LIBRAS! Que incrível!' }
  if (stars === 2) return { emoji: '🎉', text: 'Muito bem! Você está aprendendo muito! Continue praticando!' }
  if (stars === 1) return { emoji: '💪', text: 'Bom começo! A prática leva à perfeição. Tente de novo!' }
  return { emoji: '😊', text: 'Não desista! Tente novamente e você vai melhorar!' }
}

export default function Result({ score, history, totalQuestions = 10, onRestart, onHome }) {
  const maxScore = totalQuestions * 10
  const stars    = getStars(score, totalQuestions)
  const { emoji, text } = getMessage(stars)
  const correctCount = history.filter(h => h.correct).length

  return (
    <div className="screen result-screen">
      <div className="result-hero">
        <div className="result-emoji">{emoji}</div>
        <h2 className="result-title">Resultado Final</h2>

        <div className="stars-row">
          {[1, 2, 3].map(n => (
            <span key={n} className={`star ${n <= stars ? 'star-lit' : 'star-dim'}`}>★</span>
          ))}
        </div>

        <div className="score-big">
          <span className="score-big-num">{score}</span>
          <span className="score-big-max">/ {maxScore} pontos</span>
        </div>

        <div className="result-stats">
          <div className="stat-pill stat-correct">✅ {correctCount} corretas</div>
          <div className="stat-pill stat-wrong">❌ {totalQuestions - correctCount} erradas</div>
        </div>

        <p className="result-message">{text}</p>
      </div>

      {history.some(h => !h.correct) && (
        <div className="result-mistakes">
          <h3>Sinais para praticar mais:</h3>
          <div className="mistake-list">
            {history.filter(h => !h.correct).map((h, i) => (
              <div key={i} className="mistake-item">
                <span className="mistake-sign">{h.signId}</span>
                <span className="mistake-arrow">→</span>
                <span className="mistake-chosen">{h.chosen}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="result-actions">
        <button className="btn btn-primary btn-large" onClick={onRestart}>
          🔄 Tentar Novamente
        </button>
        <button className="btn btn-secondary" onClick={onHome}>
          🏠 Início
        </button>
      </div>
    </div>
  )
}
