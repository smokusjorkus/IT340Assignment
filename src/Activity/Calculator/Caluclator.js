import React, { useState } from "react";
import CalcButtons from "../../Components/CalcButtons";
import CalcScreen from "../../Components/CalcScreen";

function App() {
  const [expression, setExpression] = useState(""); // for input (top screen)
  const [result, setResult] = useState("0"); // for output (bottom screen)

  // append number
  const appendNumber = (number) => {
    setExpression((prev) => prev + number);
  };

  // append operator
  const appendOperator = (operator) => {
    if (expression === "") return; // prevent operator first
    setExpression((prev) => prev + operator);
  };

  // calculate result
  const calculateResult = () => {
    try {
      const evalResult = eval(expression);
      setResult(String(evalResult));
    } catch (error) {
      setResult("Error");
    }
  };

  // clear screens
  const clearScreen = () => {
    setExpression("");
    setResult("0");
  };

  return (
    <div className="calc-body">
      <div className="calc-container">
        <h1 className="calc-title">You're Funny</h1>
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div>
            <CalcScreen value={result} />

            <CalcScreen value={expression || "0"} />
          </div>
          <div>
            <CalcButtons
              onNumberClick={appendNumber}
              onOperatorClick={appendOperator}
              onCalculate={calculateResult}
              onClear={clearScreen}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
