import React from 'react';

export function ComponentTests() {
  const runTests = () => {
    const results = [];

    const checks = [
      { id: '#basic-output-1', name: 'Базовые компоненты (задание 1)' },
      { id: '#basic-output-2', name: 'Children и условный рендеринг (задание 2)' },
      { id: '#stateful-output-1', name: 'Классовые компоненты (задание 3)' },
      { id: '#stateful-output-2', name: 'Обработка событий (задание 4)' },
      { id: '#lifecycle-output', name: 'Жизненный цикл (задание 5)' },
      { id: '#hooks-output-1', name: 'useState и useEffect (задание 6)' },
      { id: '#hooks-output-2', name: 'Кастомные хуки и Context (задание 7)' },
    ];

    checks.forEach(check => {
      const container = document.querySelector(check.id);
      const childrenCount = container ? container.children.length : 0;
      results.push({
        name: check.name,
        passed: childrenCount > 0,
        message: `Найдено элементов: ${childrenCount}`,
      });
    });

    const passed = results.filter(r => r.passed).length;
    const total = results.length;

    console.log('=== РЕЗУЛЬТАТЫ ТЕСТИРОВАНИЯ ===');
    results.forEach(r => {
      console.log(`${r.passed ? '✅' : '❌'} ${r.name}: ${r.message}`);
    });

    alert(`Тестирование завершено: ${passed}/${total} тестов пройдено`);
  };

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', padding: '1rem' }}>
      <button
        onClick={runTests}
        style={{
          background: '#3498db',
          color: 'white',
          border: 'none',
          padding: '0.75rem 1.5rem',
          borderRadius: '6px',
          fontSize: '1.1rem',
          cursor: 'pointer',
        }}
      >
        Запустить тесты компонентов
      </button>

      <div style={{ marginTop: '2rem', textAlign: 'left' }}>
        <h3>Инструкция по проверке:</h3>
        <ul>
          <li>Убедитесь, что все компоненты отображаются корректно</li>
          <li>Проверьте работу счетчиков и форм</li>
          <li>Убедитесь, что обработчики событий работают</li>
          <li>Проверьте работу хуков и жизненного цикла</li>
        </ul>
      </div>
    </div>
  );
}