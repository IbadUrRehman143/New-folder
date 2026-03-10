import React, { useState } from 'react';

const CreateTask = ({ onAddTask, setPage }) => {
  const [taskName, setTaskName] = useState("");

  const handleAdd = async () => {
    if (taskName.trim()) {
      try {
        // 1. Backend API ko data bhej rahe hain
        const response = await fetch('http://localhost:5000/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: taskName })
        });

        if (response.ok) {
          console.log("✅ Task saved in MySQL!");
          // 2. UI update karne ke liye purana function call kar rahe hain
          onAddTask(taskName); 
          setTaskName("");
          // 3. Task list par bhej dein
          setPage('list');
        } else {
          alert("MySQL mein save nahi ho saka. Server check karein.");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        alert("Server band hai! Pehle 'node server.js' chaliye.");
      }
    }
  };

  return (
    <div className="container-fluid bg-light vh-100 d-flex align-items-center">
      <div className="card shadow border-0 rounded-4 p-4 mx-auto w-100" style={{ maxWidth: '500px' }}>
        <h3 className="fw-bold mb-4">Create New Task</h3>
        <div className="mb-4">
          <label className="form-label text-secondary small">Task Description</label>
          <textarea 
            className="form-control rounded-3 p-3 bg-light border-0 shadow-inner" 
            rows="5" 
            placeholder="What needs to be done today?"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
          ></textarea>
        </div>
        <div className="d-grid gap-2">
          <button onClick={handleAdd} className="btn btn-dark btn-lg rounded-3 py-3 fw-bold">
            Save Task
          </button>
          <button onClick={() => setPage('list')} className="btn btn-link text-decoration-none text-muted">
            Go to Task List
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTask;