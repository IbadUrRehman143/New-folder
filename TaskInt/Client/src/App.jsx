import React, { useState, useEffect } from 'react';
import Login from './components/Login/Login';
import CreateTask from './components/CreateTask/CreateTask';
import TaskList from './components/TaskLists/TaskLists';

function App() {
  const [view, setView] = useState('login');
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks');
      const data = await response.json();
      setTasks(data);
    } catch (err) { console.log("Server error", err); }
  };

  useEffect(() => { fetchTasks(); }, [view]);

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        // UI se foran remove karne ke liye
        setTasks(prev => prev.filter(t => t.id !== id));
      }
    } catch (err) { console.log("Delete failed", err); }
  };

  return (
    <div className="bg-light min-vh-100">
      {view === 'login' && <Login onLogin={() => setView('create')} />}
      {view === 'create' && <CreateTask onAddTask={() => setView('list')} setPage={setView} />}
      {view === 'list' && (
        <TaskList 
          tasks={tasks} 
          setPage={setView} 
          onDelete={deleteTask} 
          onLogout={() => setView('login')} 
        />
      )}
    </div>
  );
}
export default App;