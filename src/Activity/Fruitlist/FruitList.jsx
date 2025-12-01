import React, { Fragment, useState } from "react";
import "./FruitList.css";

export default function FruitList() {
  const [fruitInput, setFruitInput] = useState("");
  const [fruits, setFruits] = useState([]);

  // Correct state for count
  const [count, setCount] = useState(0);

  const addFruit = () => {
    if (fruitInput.trim() === "") return;
    setFruits([...fruits, fruitInput.trim()]);
    setFruitInput("");

    // increment count
    setCount(count + 1);
  };

  const printArray = fruits.map((fruit, index) => <li key={index}>{fruit}</li>);

  return (
    <Fragment>
      <div className="container">
        <h1 className="title">Favorite Fruit</h1>

        <p>Total Fruits Added: {count}</p>

        <div className="input-container">
          <input
            className="input"
            type="text"
            value={fruitInput}
            onChange={(e) => setFruitInput(e.target.value)}
            placeholder="Enter a fruit"
          />
          <button onClick={addFruit}>Add Fruit</button>
        </div>

        <ul className="fruit-list">{printArray}</ul>
      </div>
    </Fragment>
  );
}
