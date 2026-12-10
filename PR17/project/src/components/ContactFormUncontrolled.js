import React, { useRef } from 'react';

export default function ContactFormUncontrolled() {
  // Создаем ссылки на DOM-элементы
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Получаем значения напрямую из DOM
    const data = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      message: messageRef.current.value,
    };

    // Проверка на пустые поля
    if (!data.name || !data.email || !data.message) {
      alert('Пожалуйста, заполните все поля!');
      return;
    }

    console.log('Данные из неуправляемой формы:', data);
    alert(`Спасибо, ${data.name}! Ваше сообщение отправлено.`);
    
    // Очистка формы после отправки
    e.target.reset();
  };

  return (
    <div className="form-container">
      <h2>Обратная связь (useRef)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Имя:</label>
          <input type="text" ref={nameRef} placeholder="Введите имя" />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" ref={emailRef} placeholder="Введите email" />
        </div>

        <div className="form-group">
          <label>Сообщение:</label>
          <textarea ref={messageRef} placeholder="Ваше сообщение..." rows="4" />
        </div>

        <button type="submit" className="submit-btn">Отправить</button>
      </form>
    </div>
  );
}