import React from "react";

function Counter({ id, count, setCount }) {
  const counterContainerStyle = {
    border: "1px solid #e0e0e0",
    margin: "15px 10px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
    width: "250px", // Fixed width for better grid layout
    textAlign: "center",
  };

  const buttonBaseStyle = {
    padding: "8px 15px",
    margin: "0 5px",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "background-color 0.2s",
    border: "none",
  };

  const incrementButtonStyle = {
    ...buttonBaseStyle,
    backgroundColor: "#aae858", // Green Accent
    color: "#1c4274",
  };

  const decrementButtonStyle = {
    ...buttonBaseStyle,
    backgroundColor: "#e3f2fd", // Light Blue
    color: "#1c4274",
  };

  const resetButtonStyle = {
    ...buttonBaseStyle,
    backgroundColor: "#c62828", // Red for reset
    color: "white",
    padding: "8px 10px",
    fontSize: "12px",
    marginTop: "10px",
    width: "100%", // Full width for separation
  };

  return (
    <div style={counterContainerStyle}>
      <h3
        style={{ color: "#1c4274", fontSize: "1.2rem", margin: "0 0 10px 0" }}
      >
        Counter #{id}
      </h3>
      <p
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          color: "#333",
          margin: "10px 0 20px 0",
        }}
      >
        Value: {count}
      </p>
      <button onClick={() => setCount(count + 1)} style={incrementButtonStyle}>
        [ + ]
      </button>
      <button
        onClick={() => setCount(count > 0 ? count - 1 : 0)}
        style={decrementButtonStyle}
      >
        [ - ]
      </button>
      <button onClick={() => setCount(0)} style={resetButtonStyle}>
        Reset Counter
      </button>
    </div>
  );
}

export default Counter;
