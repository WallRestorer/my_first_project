import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, onToggle, onEdit, onDelete, busyId }) => {
  if (loading) {
    return <div className="loader">Загрузка задач...</div>;
  }

  if (!tasks.length) {
    return <p className="empty">Задач пока нет. Добавьте первую!</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          busy={busyId === task.id}
        />
      ))}
    </ul>
  );
};

export default TaskList;