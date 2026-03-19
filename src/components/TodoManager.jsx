import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { Plus, Trash2, Edit2, CheckCircle2, Circle, Check } from 'lucide-react';

export default function TodoManager() {
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newPriority, setNewPriority] = useState('medium');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    const savedTasks = db.get('tasks', [
      { id: 1, text: 'Design hero section typing animation', completed: true, priority: 'high' },
      { id: 2, text: 'Develop Pomodoro timer countdown ring', completed: false, priority: 'medium' },
      { id: 3, text: 'Optimize responsiveness for mobile drawer', completed: false, priority: 'medium' },
    ]);
    setTasks(savedTasks);
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false,
      priority: newPriority
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    db.set('tasks', updated);
    setNewTaskText('');
    setNewPriority('medium');
  };

  const toggleTask = (id) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(updated);
    db.set('tasks', updated);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    db.set('tasks', updated);
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    if (!editingText.trim()) return;
    const updated = tasks.map(t => t.id === id ? { ...t, text: editingText.trim() } : t);
    setTasks(updated);
    db.set('tasks', updated);
    setEditingId(null);
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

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
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value)}
          className="todo-priority-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" className="btn btn-primary btn-icon-only">
          <Plus size={20} />
        </button>
      </form>
      <div className="todo-filters">
        {['all', 'active', 'completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`todo-filter-btn ${filter === f ? 'active' : ''}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      <div className="todo-list">
        {filteredTasks.length === 0 ? (
          <div className="todo-empty">No tasks found</div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`todo-item ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
              <button onClick={() => toggleTask(task.id)} className="todo-check-btn">
                {task.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              </button>
              
              {editingId === task.id ? (
                <div className="todo-edit-group">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />
                  <button onClick={() => saveEdit(task.id)} className="todo-save-btn">
                    <Check size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <span className="todo-text">{task.text}</span>
                  <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
                  <div className="todo-item-actions">
                    <button onClick={() => startEdit(task.id, task.text)} className="todo-action-btn">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => deleteTask(task.id)} className="todo-action-btn delete">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
