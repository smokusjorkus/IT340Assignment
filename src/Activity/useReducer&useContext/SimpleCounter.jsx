import React, { useState } from 'react';
import './SimpleCounter.css';

export default function SimpleCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="simple-counter">
      <h2>Counter</h2>
      <p className="counter-value">{count}</p>
      <div className="simple-counter-buttons">
        <button className="increment" onClick={() => setCount(count + 1)}>[ + ]</button>
        <button className="decrement" onClick={() => setCount(count - 1)}>[ - ]</button>
      </div>
    </div>
  );
}
