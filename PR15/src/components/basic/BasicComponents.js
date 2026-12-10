import React, { useState } from 'react';
import './BasicComponents.css';

// 1.1 Функциональный компонент с props
function WelcomeMessage({ name, age }) {
  return (
    <div className="welcome">
      <h4>Привет, {name}!</h4>
      <p>Тебе {age} лет.</p>
    </div>
  );
}

// 1.2 Карточка пользователя
function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.avatar} alt={user.name} width="64" height="64" />
      <div>
        <h4>{user.name}</h4>
        <p>{user.email}</p>
        <span className={user.isOnline ? 'online' : 'offline'}>
          {user.isOnline ? 'В сети' : 'Не в сети'}
        </span>
      </div>
    </div>
  );
}

// 1.3 Кнопка с вариантами
function Button({ variant = 'primary', size = 'medium', onClick, children }) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// 2.1 Card с children
function Card({ title, children }) {
  return (
    <div className="card">
      {title && <h4 className="card-title">{title}</h4>}
      <div className="card-body">{children}</div>
    </div>
  );
}

// 2.2 Toggle
function Toggle({ buttonText = 'Показать/скрыть', children }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible(v => !v)}>{buttonText}</button>
      {visible && <div className="toggle-content">{children}</div>}
    </div>
  );
}

// 2.3 ConditionalMessage
function ConditionalMessage({ status }) {
  const messages = {
    success: 'Операция выполнена успешно!',
    error: 'Произошла ошибка.',
    warning: 'Внимание! Проверьте данные.',
  };
  return (
    <div className={`message message-${status}`}>
      {messages[status] || 'Неизвестный статус'}
    </div>
  );
}

export default function BasicComponents() {
  const userData = {
    name: 'Анна Иванова',
    email: 'anna@example.com',
    avatar: 'https://i.pravatar.cc/100?img=5',
    isOnline: true,
  };

  return (
    <section className="task-section">
      <h2>Базовые компоненты</h2>

      <div className="component-demo">
        <h3>Задание 1: Компоненты с props</h3>
        <div id="basic-output-1" className="output">
          <WelcomeMessage name="Иван" age={25} />
          <UserCard user={userData} />
          <Button variant="primary" onClick={() => alert('Клик!')}>
            Нажми меня
          </Button>
        </div>
      </div>

      <div className="component-demo">
        <h3>Задание 2: Children и условный рендеринг</h3>
        <div id="basic-output-2" className="output">
          <Card title="Пример карточки">
            <p>Это содержимое карточки</p>
          </Card>

          <Toggle buttonText="Показать/скрыть">
            <p>Секретный контент!</p>
          </Toggle>

          <ConditionalMessage status="success" />
          <ConditionalMessage status="warning" />
        </div>
      </div>
    </section>
  );
}