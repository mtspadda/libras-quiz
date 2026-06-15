import React, { useState, useEffect, useCallback } from 'react'
import HandSign from './HandSign.jsx'
import { getRandomQuestions } from '../data/signs.js'

const TOTAL = 10

export default function Quiz({ onFinish }) {
  const [questions]        = useState(() => getRandomQuestions(TOTAL))
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected]     = useState(null)   // option chosen
  const [phase, setPhase]           = useState('answering') // 'answering' | 'feedback'
  const [score, setScore]           = useState(0)
  const [streak, setStreak]         = useState(0)
  const [history, setHistory]       = useState([])     // {correct, chosen, sign}

  const current = questions[currentIdx]

  const handleAnswer = useCallback((option) => {
    if (phase !== 'answering') return
    const correct = option === current.resposta
    setSelected(option)
    setPhase('feedback')
    if (correct) {
      const bonus = streak >= 2 ? 5 : 0
      setScore(s => s + 10 + bonus)
      setStreak(s => s + 1)
    } else {
      setStreak(0)
    }
    setHistory(h => [...h, { correct, chosen: option, signId: current.id }])
  }, [phase, current, streak])

  const handleNext = useCallback(() => {
    if (currentIdx + 1 >= TOTAL) {
      onFinish(score, history)
      return
    }
    setCurrentIdx(i => i + 1)
    setSelected(null)
    setPhase('answering')
  }, [currentIdx, score, history, onFinish, selected, current])

  // keyboard support
  useEffect(() => {
    const keys = { '1': 0, '2': 1, '3': 2, '4': 3, Enter: 'next' }
    const handler = (e) => {
      if (e.key === 'Enter' && phase === 'feedback') { handleNext(); return }
      const idx = keys[e.key]
      if (idx !== undefined && phase === 'answering') {
        handleAnswer(current.opcoes[idx])
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [phase, current, handleAnswer, handleNext])

  const isCorrect = selected === current.resposta
  const progress  = ((currentIdx) / TOTAL) * 100

  return (
    <div className="screen quiz-screen">
      {/* header */}
      <div className="quiz-header">
        <div className="quiz-progress-wrap">
          <span className="quiz-counter">
            {currentIdx + 1} / {TOTAL}
          </span>
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="quiz-score">
          <span className="score-label">⭐ Pontos</span>
          <span className="score-value">{score}</span>
        </div>
        {streak >= 3 && (
          <div className="streak-badge">🔥 {streak} seguidos!</div>
        )}
      </div>

      {/* sign card */}
      <div className={`sign-card ${phase === 'feedback' ? (isCorrect ? 'card-correct' : 'card-wrong') : ''}`}>
        <div className="sign-category">{current.categoria}</div>
        <div className="sign-illustration">
          <HandSign signId={current.id} size={200} />
        </div>
        <p className="sign-question">{current.pergunta}</p>
      </div>

      {/* options */}
      <div className="options-grid">
        {current.opcoes.map((opt, i) => {
          let cls = 'btn btn-option'
          if (phase === 'feedback') {
            if (opt === current.resposta) cls += ' btn-correct'
            else if (opt === selected)    cls += ' btn-wrong'
            else                          cls += ' btn-dimmed'
          }
          return (
            <button
              key={opt}
              className={cls}
              onClick={() => handleAnswer(opt)}
              disabled={phase === 'feedback'}
            >
              <span className="option-key">{i + 1}</span>
              {opt}
            </button>
          )
        })}
      </div>

      {/* explanation panel */}
      {phase === 'feedback' && (
        <div className={`explanation-panel ${isCorrect ? 'explanation-correct' : 'explanation-wrong'}`}>
          <div className="explanation-header">
            {isCorrect
              ? <span>✅ {streak >= 3 ? 'Incrível! +15 pontos (bônus de sequência! 🔥)' : 'Correto! +10 pontos'}</span>
              : <span>❌ Resposta correta: <strong>{current.resposta}</strong></span>
            }
          </div>
          <p className="explanation-body">
            <strong>{current.descricao}.</strong>{' '}
            {current.instrucao}
          </p>
          <p className="explanation-curiosity">
            💡 <em>{current.curiosidade}</em>
          </p>
          <button
            className="btn btn-primary btn-next"
            onClick={handleNext}
          >
            {currentIdx + 1 >= TOTAL ? '🏁 Ver resultado!' : 'Próximo sinal →'}
          </button>
        </div>
      )}
    </div>
  )
}
