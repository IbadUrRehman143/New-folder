const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'task_db'
});

db.connect((err) => {
    if (err) return console.error('❌ MySQL Connection Error: ' + err.message);
    console.log('✅ MySQL Connected Successfully!');
});

// GET: Load all tasks
app.get('/api/tasks', (req, res) => {
    db.query('SELECT * FROM tasks ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

// POST: Add new task
app.post('/api/tasks', (req, res) => {
    const { text } = req.body;
    db.query('INSERT INTO tasks (text) VALUES (?)', [text], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ success: true, id: result.insertId });
    });
});

// DELETE: Remove task by ID
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    console.log("👉 Server receiving delete request for ID:", id);
    
    db.query('DELETE FROM tasks WHERE id = ?', [id], (err, result) => {
        if (err) return res.status(500).json(err);
        console.log("✅ Row deleted in MySQL. Rows affected:", result.affectedRows);
        res.json({ success: true });
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));