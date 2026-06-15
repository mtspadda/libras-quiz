import React, { useState, useCallback } from 'react'
import Home         from './components/Home.jsx'
import Quiz         from './components/Quiz.jsx'
import Result       from './components/Result.jsx'
import TeacherGuide from './components/TeacherGuide.jsx'

export default function App() {
  const [screen, setScreen]   = useState('home')   // 'home' | 'quiz' | 'result' | 'guide'
  const [result, setResult]   = useState(null)      // { score, history }

  const handleFinish = useCallback((score, history) => {
    setResult({ score, history })
    setScreen('result')
  }, [])

  const handleRestart = useCallback(() => {
    setResult(null)
    setScreen('quiz')
  }, [])

  const handleHome = useCallback(() => {
    setResult(null)
    setScreen('home')
  }, [])

  return (
    <div className="app">
      <div className="app-container">
        {screen === 'home'   && <Home    onStart={() => setScreen('quiz')} onGuide={() => setScreen('guide')} />}
        {screen === 'quiz'   && <Quiz    onFinish={handleFinish} />}
        {screen === 'result' && result && (
          <Result
            score={result.score}
            history={result.history}
            onRestart={handleRestart}
            onHome={handleHome}
          />
        )}
        {screen === 'guide'  && <TeacherGuide onBack={handleHome} />}
      </div>
    </div>
  )
}
