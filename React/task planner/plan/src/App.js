import React, { useState } from 'react';
import TaskList from './TaskList';
import './App.css';

function App() {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [lastAddedTask, setLastAddedTask] = useState('');
  const [headerBg, setHeaderBg] = useState('transparent');

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmedTask = taskInput.trim();
    if (!trimmedTask) return;

    // Append to list and update message state
    setTasks((prevTasks) => [...prevTasks, trimmedTask]);
    setLastAddedTask(trimmedTask);

    // Clear input & set header background to lightblue
    setTaskInput('');
    setHeaderBg('lightblue');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <div className="card p-4 mb-4 shadow-sm">
        <h1 
          className="card-title text-center p-2 rounded" 
          style={{ backgroundColor: headerBg, transition: 'background-color 0.3s' }}
        >
          Task Planner
        </h1>

        <form onSubmit={handleAddTask} className="mb-4">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Enter task name..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </div>
        </form>

        <TaskList tasks={tasks} lastAddedTask={lastAddedTask} />
      </div>
    </div>
  );
}

export default App;