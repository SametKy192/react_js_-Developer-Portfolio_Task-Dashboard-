import React, { useState, useEffect } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { db } from '../services/db';
import { Plus, Trash2, Edit2, CheckCircle2, Circle, Check } from 'lucide-react';

/**
 * TodoManager Bileşeni - Görev Yöneticisi Aracı.
 * Yapılacak işlerin listelenmesi, öncelik düzeyine göre kaydedilmesi, 
 * durum değiştirme (bitti/aktif), metin güncelleme ve silme işlevlerini sunar.
 */
export default function TodoManager() {
  const { t } = useNavigation(); // Çeviri metinlerini alıyoruz
  const [tasks, setTasks] = useState([]); // Görevler listesi
  const [newTaskText, setNewTaskText] = useState(''); // Yeni eklenen görev metni
  const [newPriority, setNewPriority] = useState('medium'); // Yeni görevin öncelik seviyesi
  const [filter, setFilter] = useState('all'); // Görev listesi filtresi
  const [editingId, setEditingId] = useState(null); // Güncellenen görevin ID'si
  const [editingText, setEditingText] = useState(''); // Güncellenen görev metni

  useEffect(() => {
    // Sayfa yüklendiğinde LocalStorage'dan görevleri çekiyoruz, boşsa mock veriler yüklenir
    const savedTasks = db.get('tasks', [
      { id: 1, text: 'Design hero section typing animation', completed: true, priority: 'high' },
      { id: 2, text: 'Develop Pomodoro timer countdown ring', completed: false, priority: 'medium' },
      { id: 3, text: 'Optimize responsiveness for mobile drawer', completed: false, priority: 'medium' },
    ]);
    setTasks(savedTasks);
  }, []);

  // Yeni görev ekleyen fonksiyon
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
    db.set('tasks', updated); // LocalStorage'a yaz
    setNewTaskText('');
    setNewPriority('medium');
  };

  // Görevin bitti/aktif durumunu değiştiren fonksiyon
  const toggleTask = (id) => {
    const updated = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    setTasks(updated);
    db.set('tasks', updated);
  };

  // Görevi silen fonksiyon
  const deleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    db.set('tasks', updated);
  };

  // Görevi düzenleme modunu başlatan fonksiyon
  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  // Düzenlenen görevi kaydeden fonksiyon
  const saveEdit = (id) => {
    if (!editingText.trim()) return;
    const updated = tasks.map(t => t.id === id ? { ...t, text: editingText.trim() } : t);
    setTasks(updated);
    db.set('tasks', updated);
    setEditingId(null); // Düzenleme modundan çık
  };

  // Seçilen filtreye göre görevleri ayıklıyoruz
  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  // Öncelik etiketlerinin dil çevirilerini yapan yardımcı fonksiyon
  const translatePriority = (priority) => {
    const pMap = {
      low: t.priorityLow || 'low',
      medium: t.priorityMedium || 'medium',
      high: t.priorityHigh || 'high'
    };
    // Map üzerinde yoksa yerel etiketleri Türkçe/İngilizce eşleştirir
    if (priority === 'low') return t.language === 'tr' ? 'düşük' : 'low';
    if (priority === 'medium') return t.language === 'tr' ? 'orta' : 'medium';
    if (priority === 'high') return t.language === 'tr' ? 'yüksek' : 'high';
    return priority;
  };

  return (
    <div className="todo-widget glass-panel">
      {/* Widget Başlığı */}
      <div className="widget-header">
        <h3>{t.todoTitle}</h3>
      </div>
      
      {/* Yeni Görev Giriş Formu */}
      <form onSubmit={handleAddTask} className="todo-input-group">
        <input
          type="text"
          placeholder={t.placeholderAddTask}
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <select
          value={newPriority}
          onChange={(e) => setNewPriority(e.target.value)}
          className="todo-priority-select"
        >
          <option value="low">{t.language === 'tr' ? 'Düşük' : 'Low'}</option>
          <option value="medium">{t.language === 'tr' ? 'Orta' : 'Medium'}</option>
          <option value="high">{t.language === 'tr' ? 'Yüksek' : 'High'}</option>
        </select>
        <button type="submit" className="btn btn-primary btn-icon-only">
          <Plus size={20} />
        </button>
      </form>
      
      {/* Durum Filtre Butonları */}
      <div className="todo-filters">
        {[
          { id: 'all', label: t.todoAll },
          { id: 'active', label: t.todoActive },
          { id: 'completed', label: t.todoCompleted }
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`todo-filter-btn ${filter === f.id ? 'active' : ''}`}
          >
            {f.label}
          </button>
        ))}
      </div>
      
      {/* Görevler Listesi */}
      <div className="todo-list">
        {filteredTasks.length === 0 ? (
          <div className="todo-empty">{t.todoEmpty}</div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className={`todo-item ${task.completed ? 'completed' : ''} priority-${task.priority}`}>
              {/* Tamamlanma Durum Butonu */}
              <button onClick={() => toggleTask(task.id)} className="todo-check-btn">
                {task.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              </button>
              
              {/* Düzenleme Modu Kontrolü */}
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
                  <span className={`priority-badge priority-${task.priority}`}>
                    {translatePriority(task.priority)}
                  </span>
                  
                  {/* Görev Düzenle & Sil Kontrolleri */}
                  <div className="todo-item-actions">
                    <button onClick={() => startEdit(task.id, task.text)} className="todo-action-btn" title="Düzenle">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => deleteTask(task.id)} className="todo-action-btn delete" title="Sil">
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
