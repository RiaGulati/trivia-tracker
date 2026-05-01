const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Get top 10 scores
app.get('/api/scores', (req, res) => {
  const scores = db.prepare(
    'SELECT * FROM scores ORDER BY score DESC LIMIT 10'
  ).all();
  res.json(scores);
});

// Save a new score
app.post('/api/scores', (req, res) => {
  const { name, score, category, difficulty } = req.body;
  const result = db.prepare(
    'INSERT INTO scores (name, score, category, difficulty) VALUES (?, ?, ?, ?)'
  ).run(name, score, category, difficulty);
  res.json({ id: result.lastInsertRowid });
});

app.listen(3001, () => console.log('Backend running on port 3001'));