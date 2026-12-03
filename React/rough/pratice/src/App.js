import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleIncrement = () => {
    if (!isLocked) setCount(count + 1);
  };

  const handleDecrement = () => {
    if (!isLocked) setCount((prev) => Math.max(0, prev - 1));
  };

  const handleReset = () => {
    if (!isLocked) setCount(0);
  };

  const handlelock = () => {
    setIsLocked(!isLocked);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleIncrement} disabled={isLocked}>
        Increment
      </button>
      <button onClick={handleDecrement} disabled={isLocked || count === 0}>
        Decrement
      </button>
      <button onClick={handleReset} disabled={isLocked}>
        Reset
      </button>
      <button onClick={handlelock}>
        {isLocked ? 'Unlock' : 'Lock'}
      </button>
    </div>
  );
}

export default App;