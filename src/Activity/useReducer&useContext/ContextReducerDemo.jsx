import { ThemeProvider } from "./ThemeContext";
import { ThemeContext } from "./ThemeContext";
import { useContext, useState } from "react";
import SimpleCounter from "../useReducer&useContext/SimpleCounter";
import ThemeToggle from "../useReducer&useContext/ThemeToggle";
import SideBar from "../../Components/SideBar/SideBar";

function DemoContent() {
  const { state, dispatch } = useContext(ThemeContext);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: state.theme === "light" ? "#ffffff" : "#2c3e50",
        color: state.theme === "light" ? "#2c3e50" : "#ffffff",
        transition: "all 0.3s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "2em",
      }}
    >
      <SideBar
        isOpen={isSidebarOpen}
        width={sidebarWidth}
        onClose={toggleSidebar}
      />
      <h1 style={{ fontSize: "2.5em", marginBottom: "1em" }}>
        Context & Reducer Demo
      </h1>

      <ThemeToggle />

      <hr
        style={{
          borderColor: state.theme === "light" ? "#bdc3c7" : "#7f8c8d",
          margin: "2em 0",
          width: "80%",
          borderWidth: "2px",
        }}
      />

      <SimpleCounter />
    </div>
  );
}

export default function ContextReducerDemo() {
  return (
    <ThemeProvider>
      <DemoContent />
    </ThemeProvider>
  );
}
