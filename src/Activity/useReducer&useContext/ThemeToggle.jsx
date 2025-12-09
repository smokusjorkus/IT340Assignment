import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeToggle() {
	const { state, dispatch } = useContext(ThemeContext);

	return (
		<div style={{ textAlign: "center", marginBottom: "2em" }}>
			<p style={{ fontSize: "1.1em", marginBottom: "1em" }}>
				Current Theme: <strong>{state.theme}</strong>
			</p>
			<button
				onClick={() => dispatch({ type: "TOGGLE_THEME" })}
				style={{
					padding: "10px 20px",
					fontSize: "16px",
					fontWeight: "600",
					border: "none",
					borderRadius: "6px",
					cursor: "pointer",
					backgroundColor: state.theme === "light" ? "#f39c12" : "#3498db",
					color: "white",
					transition: "all 0.3s ease",
					boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)"
				}}
				onMouseEnter={(e) => e.target.style.opacity = "0.8"}
				onMouseLeave={(e) => e.target.style.opacity = "1"}
			>
				Change to {state.theme === "light" ? "dark" : "light"}
			</button>
		</div>
	);
}
