import React, { useState, useEffect } from 'react';

const TaskForm = ({ initial, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || '');
      setDescription(initial.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
    setError('');
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Название обязательно');
      return;
    }
    onSubmit({ title: title.trim(), description: description.trim() });
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>{initial ? 'Редактировать задачу' : 'Новая задача'}</h3>

      <input
        type="text"
        placeholder="Название"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" className="btn">{initial ? 'Сохранить' : 'Добавить'}</button>
        {initial && (
          <button type="button" className="btn btn-outline" onClick={onCancel}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;