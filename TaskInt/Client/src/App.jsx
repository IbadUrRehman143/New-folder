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
      setTasks(data); // State mein [{id: 1, text: '...'}, ...] save hoga
    } catch (error) {
      console.error("Load Error:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [view]);

  const addTask = () => setView('list');

  // DELETE FUNCTION
  const deleteTask = async (id) => {
    console.log("Button clicked for ID:", id);
    if (!id) return alert("Error: Task ID missing!");

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        // Database se delete ho gaya, ab state update karo
        setTasks(prev => prev.filter(t => t.id !== id));
        console.log("✅ Task removed from screen and DB");
      }
    } catch (error) {
      console.error("Delete request failed:", error);
    }
  };

  return (
    <div className="bg-light min-vh-100">
      {view === 'login' && <Login onLogin={() => setView('create')} />}
      {view === 'create' && <CreateTask onAddTask={addTask} setPage={setView} />}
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