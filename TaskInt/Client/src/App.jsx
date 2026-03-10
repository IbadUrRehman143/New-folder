import React, { useState, useEffect } from 'react';
import Login from './components/Login/Login';
import CreateTask from './components/CreateTask/CreateTask';
import TaskList from './components/TaskLists/TaskLists';

function App() {
  const [view, setView] = useState('login');
  const [tasks, setTasks] = useState([]);

  // Database se data laane ka function
  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks');
      const data = await response.json();
      setTasks(data); 
    } catch (error) {
      console.error("Load Error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [view]); // View change hone par data refresh hoga

  // DELETE FUNCTION
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // UI se foran hatane ke liye filter use kiya
        setTasks((prev) => prev.filter((t) => t.id !== id));
        console.log("✅ Deleted from UI and Database");
      }
    } catch (error) {
      console.error("Delete request failed:", error);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      {view === 'login' && <Login onLogin={() => setView('create')} />}
      {view === 'create' && (
        <CreateTask 
          onAddTask={() => {
            fetchTasks(); // Naya task aane par list refresh karo
            setView('list');
          }} 
          setPage={setView} 
        />
      )}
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