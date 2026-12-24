import React from 'react';

const TaskItem = ({ task, onToggle, onEdit, onDelete, busy }) => {
  return (
    <li className={`task-item ${task.completed ? 'done' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          disabled={busy}
        />
        <span className="task-title">{task.title}</span>
      </label>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-actions">
        <button className="btn-small" onClick={() => onEdit(task)} disabled={busy}>
          Редактировать
        </button>
        <button className="btn-small btn-danger" onClick={() => onDelete(task)} disabled={busy}>
          Удалить
        </button>
      </div>
    </li>
  );
};

export default TaskItem;