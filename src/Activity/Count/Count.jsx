import React, { useState } from "react";

// Assuming the Counter component definition above is used here
import Counter from "../Count/Counter";
import SideBar from "../../Components/SideBar/SideBar";

function Count({ id, count, setCount }) {
  // ... [Paste the entire styled Counter component JSX/logic here] ...
  const counterContainerStyle = {
    border: "1px solid #e0e0e0",
    margin: "15px 10px",
    padding: "20px",
    borderRadius: "10px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
    width: "250px",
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

export default function Item1() {
  const [counters, setCounters] = useState([]);

  const addCounter = () => {
    setCounters([...counters, { id: counters.length + 1, count: 0 }]);
  };

  const updateCount = (id, newCount) => {
    setCounters(
      counters.map((counter) =>
        counter.id === id ? { ...counter, count: newCount } : counter
      )
    );
  };

  const resetAll = () => {
    setCounters(counters.map((counter) => ({ ...counter, count: 0 })));
  };

  // --- STYLES FOR MANAGER COMPONENT ---
  const managerContainerStyle = {
    padding: "40px 20px",
    backgroundColor: "#f7f7f7", // Light grey background
    minHeight: "100vh",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#1c4274",
    marginBottom: "30px",
    fontSize: "2rem",
  };

  const controlPanelStyle = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginBottom: "40px",
  };

  const controlButtonStyle = {
    padding: "10px 25px",
    fontSize: "1rem",
    fontWeight: "bold",
    borderRadius: "8px",
    cursor: "pointer",
    border: "2px solid #1c4274",
    backgroundColor: "#ffffff",
    color: "#1c4274",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  };

  const counterGridStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "10px", // Use gap here to align individual counters
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div style={managerContainerStyle}>
      <SideBar
        isOpen={isSidebarOpen}
        width={sidebarWidth}
        onClose={toggleSidebar}
      />
      <h2 style={headerStyle}>Counter Manager</h2>

      <div style={controlPanelStyle}>
        <button onClick={addCounter} style={controlButtonStyle}>
          Add Counter
        </button>
        <button
          onClick={resetAll}
          style={{
            ...controlButtonStyle,
            backgroundColor: "#ffebee",
            borderColor: "#c62828",
            color: "#c62828",
          }}
        >
          Reset All
        </button>
      </div>

      <div style={counterGridStyle}>
        {counters.map((counter) => (
          <Counter
            key={counter.id}
            id={counter.id}
            count={counter.count}
            // Use function composition to pass the new count back to updateCount
            setCount={(newCount) => updateCount(counter.id, newCount)}
          />
        ))}
      </div>
    </div>
  );
}
