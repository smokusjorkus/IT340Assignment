import React from "react";
import "./CalcButtonsStyle.css";

const CalcButtons = ({
  onNumberClick,
  onOperatorClick,
  onCalculate,
  onClear,
}) => {
  return (
    <div className="calculator-body">
      <div className="buttons-container">
        <button className="number-button" onClick={() => onNumberClick(7)}>
          7
        </button>
        <button className="number-button" onClick={() => onNumberClick(8)}>
          8
        </button>
        <button className="number-button" onClick={() => onNumberClick(9)}>
          9
        </button>
        <button className="number-button" onClick={() => onOperatorClick("/")}>
          /
        </button>
      </div>

      <div className="buttons-container">
        <button className="number-button" onClick={() => onNumberClick(4)}>
          4
        </button>
        <button className="number-button" onClick={() => onNumberClick(5)}>
          5
        </button>
        <button className="number-button" onClick={() => onNumberClick(6)}>
          6
        </button>
        <button className="number-button" onClick={() => onOperatorClick("*")}>
          *
        </button>
      </div>

      <div className="buttons-container">
        <button className="number-button" onClick={() => onNumberClick(1)}>
          1
        </button>
        <button className="number-button" onClick={() => onNumberClick(2)}>
          2
        </button>
        <button className="number-button" onClick={() => onNumberClick(3)}>
          3
        </button>
        <button className="number-button" onClick={() => onOperatorClick("+")}>
          +
        </button>
      </div>

      <div className="buttons-container">
        <button className="number-button" onClick={() => onNumberClick(".")}>
          .
        </button>
        <button className="number-button" onClick={() => onNumberClick(0)}>
          0
        </button>
        <button className="number-button" onClick={onCalculate}>
          =
        </button>
        <button className="number-button" onClick={() => onOperatorClick("-")}>
          -
        </button>
      </div>

      <div className="clear-container">
        <button className="clear-button" onClick={onClear}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default CalcButtons;
