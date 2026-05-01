import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

function decode(str) {
  const txt = document.createElement('textarea')
  txt.innerHTML = str
  return txt.value
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function Quiz() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchQuestions = async () => {
      const res = await axios.get(
        `https://opentdb.com/api.php?amount=10&category=${state.category}&difficulty=${state.difficulty}&type=multiple`
      )
      setQuestions(res.data.results)
      const q = res.data.results[0]
      setAnswers(shuffle([...q.incorrect_answers, q.correct_answer]))
      setLoading(false)
    }
    fetchQuestions()
  }, [])

  const handleAnswer = async (answer) => {
    if (selected) return
    setSelected(answer)

    const isCorrect = answer === questions[current].correct_answer
    const newScore = isCorrect ? score + 1 : score
    if (isCorrect) setScore(newScore)

    setTimeout(async () => {
      if (current + 1 < questions.length) {
        const next = current + 1
        setCurrent(next)
        setAnswers(shuffle([
          ...questions[next].incorrect_answers,
          questions[next].correct_answer
        ]))
        setSelected(null)
      } else {
        await axios.post('https://trivia-tracker-backend.onrender.com/api/scores', {
          name: state.name,
          score: newScore,
          category: state.category,
          difficulty: state.difficulty
        })
        navigate('/leaderboard')
      }
    }, 1000)
  }

  if (loading) return (
    <div className="page">
      <p style={{ color: 'var(--muted)' }}>Loading questions...</p>
    </div>
  )

  const q = questions[current]
  const progress = ((current) / questions.length) * 100

  return (
    <div className="page">
      <div className="card" style={{ gap: '1.5rem' }}>
        <div className="meta-row">
          <span>Question {current + 1} of {questions.length}</span>
          <span className="score-badge">Score: {score}</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <h2>{decode(q.question)}</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {answers.map(answer => {
            let className = 'answer-btn'
            if (selected) {
              if (answer === q.correct_answer) className += ' correct'
              else if (answer === selected) className += ' wrong'
            }
            return (
              <button
                key={answer}
                className={className}
                onClick={() => handleAnswer(answer)}
                disabled={!!selected}
              >
                {decode(answer)}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}