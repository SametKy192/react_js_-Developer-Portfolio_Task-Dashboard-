import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { Plus, CheckCircle2, Circle } from 'lucide-react';

export default function TodoManager() {
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedTasks = db.get('tasks', [
      { id: 1, text: 'Design hero section typing animation', completed: true },
      { id: 2, text: 'Develop Pomodoro timer countdown ring', completed: false },
      { id: 3, text: 'Optimize responsiveness for mobile drawer', completed: false },
    ]);
    setTasks(savedTasks);
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    db.set('tasks', updated);
    setNewTaskText('');
  };

  const toggleTask = (id) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(updated);
    db.set('tasks', updated);
  };

  return (
    <div className="todo-widget glass-panel">
      <div className="widget-header">
        <h3>Task Manager</h3>
      </div>
      <form onSubmit={handleAddTask} className="todo-input-group">
        <input
          type="text"
          placeholder="Add a new task..."
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-icon-only">
          <Plus size={20} />
        </button>
      </form>
      <div className="todo-list">
        {tasks.map(task => (
          <div key={task.id} className={`todo-item ${task.completed ? 'completed' : ''}`}>
            <button onClick={() => toggleTask(task.id)} className="todo-check-btn">
              {task.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
            </button>
            <span className="todo-text">{task.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
