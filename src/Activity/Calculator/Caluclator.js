import React, { useState } from "react";
import CalcButtons from "../Calculator/CalcButtons";
import CalcScreen from "../Calculator/CalcScreen";
import SideBar from "../../Components/SideBar/SideBar";

function Calculator() {
  const [expression, setExpression] = useState(""); // for input (top screen)
  const [result, setResult] = useState("0");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  // for output (bottom screen)

  // append number
  const appendNumber = (number) => {
    // Prevent multiple leading zeros unless part of a decimal
    if (expression === "" && number === 0) return;
    setExpression((prev) => prev + number);
  };

  // append operator
  const appendOperator = (operator) => {
    if (expression === "" && operator !== "-") return; // Prevent operator first, unless it's a negative sign

    const lastChar = expression.slice(-1);
    // Prevent duplicate operators (e.g., "5++")
    if (["+", "-", "*", "/"].includes(lastChar)) {
      // Allow changing operator, e.g., 5+ -> 5*
      setExpression((prev) => prev.slice(0, -1) + operator);
    } else {
      setExpression((prev) => prev + operator);
    }
  };

  // calculate result
  const calculateResult = () => {
    if (expression === "") return;
    try {
      // WARNING: Using eval() is insecure in production. Use a library like mathjs.
      // We will keep it simple here for functionality.
      const evalResult = eval(expression);
      setResult(String(evalResult));
      setExpression(String(evalResult)); // Set expression to result for chain calculations
    } catch (error) {
      setResult("Error");
      setExpression("");
    }
  };

  // clear screens
  const clearScreen = () => {
    setExpression("");
    setResult("0");
  };

  return (
    <div className="calc-app-wrapper">
      <div className="calc-container">
        <SideBar
          isOpen={isSidebarOpen}
          width={sidebarWidth}
          onClose={toggleSidebar}
        />
        <h1 className="calc-title">You're Funny</h1>
        <div className="calc-display-area">
          <CalcScreen value={expression || "0"} isExpression={true} />
          <CalcScreen value={result} isResult={true} />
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
  );
}

export default Calculator;
