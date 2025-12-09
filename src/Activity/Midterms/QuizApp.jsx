import React, { Fragment, use } from "react";
import { useState } from "react";
import "./QuizApp.css";
import "../../Components/SideBar/SideBar";
import SideBar from "../../Components/SideBar/SideBar";

export default function QuizApp() {
  const [view, setView] = useState("maker");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleSaveQuiz = (quiz) => {
    setQuestions(quiz);
    setView("maker");
  };

  const handleSubmitAnswers = (userAnswers) => {
    setAnswers(userAnswers);
    setView("taker");
  };

  return (
    <Fragment>
      <div className="Quiz-Container">
        <SideBar
          isOpen={isSidebarOpen}
          width={sidebarWidth}
          onClose={toggleSidebar}
        />
        <h1>Collaborative Quiz Platform</h1>
        <div className="Buttons-Container">
          <button onClick={handleSaveQuiz}>Create Quiz</button>
          <button onClick={handleSubmitAnswers}>Take Quiz</button>
          <button onClick={() => setView("stats")}>View Stats</button>
        </div>

        {view === "maker" && (
          <div
            style={{
              textAlign: "center",
              border: "1px solid white",
              marginTop: "10px",
            }}
          >
            <h2>Hello World</h2>
            {/* put component here */}
          </div>
        )}

        {view === "taker" && (
          <div
            style={{
              textAlign: "center",
              border: "1px solid white",
              marginTop: "10px",
            }}
          >
            <h2>Hello World</h2>
            {/* put component here */}
          </div>
        )}
        {view === "stats" && (
          <div
            style={{
              textAlign: "center",
              border: "1px solid white",
              marginTop: "10px",
            }}
          >
            <h2>Quiz Results</h2>
            <p>Total Questions: {questions.length}</p>
            <p>Correct Answers: {answers.length}</p>
          </div>
        )}
      </div>
    </Fragment>
  );
}
