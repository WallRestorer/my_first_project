import React, { useReducer, useContext, useCallback, useMemo, useRef, useState, useEffect } from 'react';

const ThemeContext = React.createContext();

// Задание 3.1: Корзина (useReducer)
const initialCart = { items: [] };
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id);
      if (existing) {
        return { ...state, items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'CHANGE_QTY':
      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: action.qty } : i) };
    case 'CLEAR':
      return initialCart;
    default:
      return state;
  }
}

function ShoppingCart() {
  const [cart, dispatch] = useReducer(cartReducer, initialCart);
  const items = [
    { id: 1, name: 'Ноутбук', price: 1000 },
    { id: 2, name: 'Мышь', price: 50 },
    { id: 3, name: 'Клавиатура', price: 100 }
  ];

  const total = cart.items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="task-box">
      <h4>Корзина</h4>
      <div className="btn-group">
        {items.map(i => <button key={i.id} onClick={() => dispatch({ type: 'ADD', item: i })}>+ {i.name}</button>)}
      </div>
      <ul>
        {cart.items.map(i => (
          <li key={i.id}>
            {i.name} (x{i.qty}) — {i.price * i.qty} руб.
            <button onClick={() => dispatch({ type: 'REMOVE', id: i.id })}>x</button>
          </li>
        ))}
      </ul>
      <p><strong>Итого: {total} руб.</strong></p>
      <button onClick={() => dispatch({ type: 'CLEAR' })}>Очистить</button>
    </div>
  );
}

// Задание 3.2: Секундомер (useReducer)
const initialStopwatch = { isRunning: false, time: 0, laps: [] };
function stopwatchReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE': return { ...state, isRunning: !state.isRunning };
    case 'TICK': return { ...state, time: state.time + 1 };
    case 'LAP': return { ...state, laps: [...state.laps, state.time] };
    case 'RESET': return initialStopwatch;
    default: return state;
  }
}

function Stopwatch() {
  const [sw, dispatch] = useReducer(stopwatchReducer, initialStopwatch);

  useEffect(() => {
    let timer;
    if (sw.isRunning) timer = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(timer);
  }, [sw.isRunning]);

  return (
    <div className="task-box">
      <h4>Секундомер</h4>
      <p>Время: {sw.time}</p>
      <button onClick={() => dispatch({ type: 'TOGGLE' })}>{sw.isRunning ? 'Пауза' : 'Старт'}</button>
      <button onClick={() => dispatch({ type: 'LAP' })} disabled={!sw.isRunning}>Круг</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Сброс</button>
      <ul>{sw.laps.map((l, idx) => <li key={idx}>Круг {idx + 1}: {l} сек.</li>)}</ul>
    </div>
  );
}

// Задание 4: Тема (useContext)
function ThemeToggle() {
  const { theme, toggle } = useContext(ThemeContext);
  return (
    <div className="task-box" style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <h4>Тема: {theme}</h4>
      <button onClick={toggle}>Переключить</button>
    </div>
  );
}

// Задание 5: Оптимизация (useMemo)
function ExpensiveCalc() {
  const [num, setNum] = useState(1);
  const result = useMemo(() => {
    console.log('Считаем...');
    let sum = 0;
    for (let i = 0; i < 5000000; i++) sum += num;
    return sum;
  }, [num]);

  return (
    <div className="task-box">
      <h4>Сложные вычисления</h4>
      <p>Число: {num}</p>
      <p>Результат: {result}</p>
      <button onClick={() => setNum(n => n + 1)}>Увеличить</button>
    </div>
  );
}

// Задание 6: Работа с DOM (useRef)
function FocusInput() {
  const ref = useRef(null);
  return (
    <div className="task-box">
      <h4>Фокус</h4>
      <input ref={ref} placeholder="Нажми кнопку..." />
      <button onClick={() => ref.current.focus()}>Фокус</button>
    </div>
  );
}

function PrevValue() {
  const [val, setVal] = useState('');
  const prevRef = useRef('');
  
  useEffect(() => { prevRef.current = val; }, [val]);

  return (
    <div className="task-box">
      <h4>Предыдущее значение</h4>
      <input value={val} onChange={e => setVal(e.target.value)} />
      <p>Сейчас: {val}</p>
      <p>Было: {prevRef.current}</p>
    </div>
  );
}

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggle = useCallback(() => setTheme(t => t === 'light' ? 'dark' : 'light'), []);
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default function AdvancedHooks() {
  return (
    <ThemeProvider>
      <div className="section">
        <h2>Продвинутые хуки</h2>
        <div className="grid">
          <ShoppingCart />
          <Stopwatch />
          <ThemeToggle />
          <ExpensiveCalc />
          <FocusInput />
          <PrevValue />
        </div>
      </div>
    </ThemeProvider>
  );
}