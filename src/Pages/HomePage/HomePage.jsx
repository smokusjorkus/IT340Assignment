import React, { useState } from "react";
import NavBar from "../../Components/NavBar/NavBar";
import SideBar from "../../Components/SideBar/SideBar";

export default function HomePage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const mainContentStyle = {
    marginLeft: isSidebarOpen ? sidebarWidth : 0,
    transition: "margin-left 0.3s ease",
    padding: "20px",
    paddingTop: "70px",
    minHeight: "100vh",
  };

  const toggleButtonStyle = {
    position: "fixed",
    top: "20px",
    left: isSidebarOpen ? sidebarWidth + 20 : 20,
    zIndex: 1100,
    transition: "left 0.3s ease",
    padding: "10px 14px",
    cursor: "pointer",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: "6px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  };

  return (
    <div>
      <NavBar />

      <button onClick={toggleSidebar} style={toggleButtonStyle}>
        {isSidebarOpen ? "Close Menu" : "Open Menu"}
      </button>

      <SideBar
        isOpen={isSidebarOpen}
        width={sidebarWidth}
        onClose={toggleSidebar}
      />

      <div style={mainContentStyle}>
        <h1>Home Page Content</h1>
        <p>Everything should now slide smoothly!</p>
      </div>
    </div>
  );
}
