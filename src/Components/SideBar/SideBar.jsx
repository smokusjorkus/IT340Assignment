import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./SideBarStyle.css";

export default function SideBar({ isOpen, width, onClose }) {
  return (
    <motion.div
      className="sidebar-container"
      animate={{ x: isOpen ? 0 : -width }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{ width }}
    >
      <div className="sidebar-header">
        <h2>Activities</h2>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
      </div>

      <div className="sidebar-links">
        <Link to="/NameCardAct">Name Plate</Link>
        <Link to="/CountActivity">Count</Link>
        <Link to="/MidtermExam">Midterm</Link>
        <Link to="/CalculatorActivity">Calculator</Link>
        <Link to="/ContextReducer">useContext & useReducer</Link>
      </div>
    </motion.div>
  );
}
