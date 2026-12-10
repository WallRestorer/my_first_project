import React from 'react';
import BasicHooks from './components/BasicHooks';
import AdvancedHooks from './components/AdvancedHooks';
import CustomHooks from './components/CustomHooks';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>ПР №16: Хуки в React</h1>
      </header>
      <main>
        <BasicHooks />
        <AdvancedHooks />
        <CustomHooks />
      </main>
    </div>
  );
}

export default App;