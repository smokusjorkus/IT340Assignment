import React from "react";

const CalcScreen = ({ value, variant }) => {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <input
        type="text"
        className={`calc-screen ${variant}`}
        value={value}
        readOnly
        style={{
          textAlign: "right",
          gap: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      />
    </div>
  );
};

export default CalcScreen;
