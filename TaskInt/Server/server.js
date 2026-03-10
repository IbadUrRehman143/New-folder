const express = require('express');
const mysql = require('mysql2');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// --- 1. MySQL Connection ---
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'task_db' // Ensure karein phpMyAdmin mein ye DB bana hai
});

db.connect((err) => {
    if (err) console.error('❌ MySQL Connect nahi hua: ' + err.message);
    else console.log('✅ MySQL Connected!');
});

// --- 2. Aapki Manually Banayi Hui File ka Path ---
const DATA_FILE = path.join(__dirname, 'tasks.json');

// File se data nikalne ka function
const getJSONTasks = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data || "[]");
    } catch (err) {
        return []; // Agar file khali ho ya error de
    }
};

// File mein data save karne ka function
const saveJSONTasks = (tasks) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
};

// --- 3. API ROUTES ---

// GET: Tasks dikhane ke liye
app.get('/api/tasks', (req, res) => {
    db.query('SELECT * FROM tasks ORDER BY id DESC', (err, results) => {
        if (err) return res.json(getJSONTasks()); // Agar SQL fail ho to JSON dikhao
        res.json(results);
    });
});

// POST: MySQL aur JSON dono mein save karega
app.post('/api/tasks', (req, res) => {
    const { text } = req.body;

    // A. MySQL mein Insert
    db.query('INSERT INTO tasks (text) VALUES (?)', [text], (err, result) => {
        let taskId = Date.now();
        if (!err) taskId = result.insertId;

        const newTask = { id: taskId, text: text };

        // B. Aapki manual JSON file mein update
        const tasks = getJSONTasks();
        tasks.push(newTask);
        saveJSONTasks(tasks);

        res.json(newTask);
    });
});

// DELETE: Dono jagah se delete karega
app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;

    // A. MySQL se delete
    db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
        // B. JSON file se delete
        let tasks = getJSONTasks();
        const updatedTasks = tasks.filter(t => t.id != id);
        saveJSONTasks(updatedTasks);

        res.json({ success: true });
    });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));