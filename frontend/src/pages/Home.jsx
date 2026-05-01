import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('9')
  const [difficulty, setDifficulty] = useState('medium')
  const navigate = useNavigate()

  const startQuiz = () => {
    if (!name.trim()) return alert('Please enter your name!')
    navigate('/quiz', { state: { name, category, difficulty } })
  }

  return (
    <div>
      <h1>JetPunk 2.0</h1>
      <input
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="9">General Knowledge</option>
        <option value="21">Sports</option>
        <option value="23">History</option>
        <option value="18">Science</option>
      </select>
      <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
      <button onClick={startQuiz}>Start Quiz</button>
      <button onClick={() => navigate('/leaderboard')}>Leaderboard</button>
    </div>
  )
}