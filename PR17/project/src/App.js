import React, { useState } from 'react';
import './App.css';
import UserRegistrationForm from './components/UserRegistrationForm';
import UserRegistrationFormWithValidation from './components/UserRegistrationFormWithValidation';
import ContactFormUncontrolled from './components/ContactFormUncontrolled';

function App() {
  const [activeTab, setActiveTab] = useState('simple');

  return (
    <div className="app-container">
      <header>
        <h1>ПР №17: Работа с формами в React</h1>
      </header>

      <div className="tabs">
        <button className={activeTab === 'simple' ? 'active' : ''} onClick={() => setActiveTab('simple')}>Задание 1: Базовая форма</button>
        <button className={activeTab === 'validation' ? 'active' : ''} onClick={() => setActiveTab('validation')}>Задание 2: Валидация</button>
        <button className={activeTab === 'uncontrolled' ? 'active' : ''} onClick={() => setActiveTab('uncontrolled')}>Задание 3: useRef</button>
      </div>

      <main className="content">
        {activeTab === 'simple' && <UserRegistrationForm />}
        {activeTab === 'validation' && <UserRegistrationFormWithValidation />}
        {activeTab === 'uncontrolled' && <ContactFormUncontrolled />}
      </main>
    </div>
  );
}

export default App;