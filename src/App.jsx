import { useCallback, useState } from 'react'
import { COUNTRIES } from './data/countries.js'
import { useGame } from './hooks/useGame.js'
import { useRecords } from './hooks/useRecords.js'
import HomeScreen from './components/HomeScreen.jsx'
import GameScreen from './components/GameScreen.jsx'
import EndScreen from './components/EndScreen.jsx'
import './App.css'

function App() {
  const { records, recordGame } = useRecords()
  const [summary, setSummary] = useState(null)
  // 'home' : page d'accueil · 'play' : partie en cours ou écran de fin
  const [screen, setScreen] = useState('home')
  const [returnedHome, setReturnedHome] = useState(false)

  const handleFinish = useCallback((result) => setSummary(recordGame(result)), [recordGame])
  const game = useGame(COUNTRIES, { onFinish: handleFinish })
  const { state, total, restart } = game

  // Chaque lancement depuis l'accueil ou l'écran de fin démarre une partie neuve.
  const startGame = useCallback(() => {
    setSummary(null)
    restart()
    setScreen('play')
  }, [restart])

  const goHome = useCallback(() => {
    setReturnedHome(true)
    setScreen('home')
  }, [])

  let content
  if (screen === 'home') {
    content = <HomeScreen records={records} onStart={startGame} focusTitle={returnedHome} />
  } else if (state.status === 'finished') {
    content = (
      <EndScreen
        score={state.score}
        correctCount={state.correctCount}
        total={total}
        bestStreak={state.bestStreak}
        quip={state.quip}
        records={records}
        summary={summary}
        onRestart={startGame}
        onHome={goHome}
      />
    )
  } else {
    content = <GameScreen game={game} bestScore={records.bestScore} />
  }

  return <main className="app">{content}</main>
}

export default App
