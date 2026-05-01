import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Leaderboard() {
  const [scores, setScores] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchScores = async () => {
      const res = await axios.get('https://trivia-tracker-backend.onrender.com/api/scores')
      setScores(res.data)
    }
    fetchScores()
  }, [])

  return (
    <div className="page">
      <h1>Leader<br />board</h1>
      <p className="subtitle" style={{ margin: '0.5rem 0 2rem' }}>Top 10 all-time scores</p>
      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
              <th>Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {scores.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', color: 'var(--muted)' }}>
                  No scores yet — be the first!
                </td>
              </tr>
            )}
            {scores.map((s, i) => (
              <tr key={s.id}>
                <td>
                  <span className={`rank rank-${i + 1}`}>#{i + 1}</span>
                </td>
                <td>{s.name}</td>
                <td><strong>{s.score}</strong>/10</td>
                <td style={{ textTransform: 'capitalize', color: 'var(--muted)' }}>{s.difficulty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: '1.5rem', width: '100%', maxWidth: '500px' }}>
        <button className="btn-primary" onClick={() => navigate('/')}>Play Again</button>
      </div>
    </div>
  )
}