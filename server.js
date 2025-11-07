// Express server & session API

const express = require('express');
const mysql = require('mysql2');
const { v4: uuidv4 } = require('uuid');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Configure DB
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Set your MySQL user
  password: '', // Set your MySQL password
  database: 'live_sessions_db'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL');
});

// Start admin session
app.post('/api/start-session', (req, res) => {
  const unique_id = uuidv4();
  const sessionURL = `http://localhost:3000/session/${unique_id}`;
  db.query(
    'INSERT INTO live_sessions (type, unique_id, userurl) VALUES (?, ?, ?)',
    ['admin', unique_id, sessionURL],
    (err, result) => {
      if (err) return res.status(500).json({ error: err });
      return res.json({
        id: result.insertId,
        type: 'admin',
        unique_id,
        userurl: sessionURL
      });
    }
  );
});

// Get session details for student/user
app.get('/api/session/:unique_id', (req, res) => {
  const { unique_id } = req.params;
  db.query(
    'SELECT * FROM live_sessions WHERE unique_id = ?',
    [unique_id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err });
      if (results.length === 0) return res.status(404).json({ error: 'Session not found' });
      return res.json(results[0]);
    }
  );
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});