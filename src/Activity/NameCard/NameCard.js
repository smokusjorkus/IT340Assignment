import logo from "./logo.svg";
import "./App.css";
import { Fragment } from "react/jsx-runtime";
import Namecard from "../../Components/Namecard.jsx";
import { useState } from "react";

function Bruh() {
  const listOfNames = [
    { id: 1, studName: "Johanne Lumauag", course: "BSIT", year: "3" },
    { id: 2, studName: "Joseph Butihen", course: "BSIT", year: "3" },
    { id: 3, studName: "Dione Alesna", course: "BSIT", year: "3" },
    { id: 4, studName: "Ronel Atillo", course: "BSIT", year: "3" },
    { id: 5, studName: "Russjie Hopista", course: "BSIT", year: "3" },
    { id: 6, studName: "Charles Hudar", course: "BSIT", year: "3" },
    { id: 7, studName: "Kent Abadiano", course: "BSIT", year: "3" },
    { id: 8, studName: "Jivonz Dy", course: "BSIT", year: "3" },
  ];

  const printArray = listOfNames.map((item) => <Namecard data={item} />);
  const [count, setCount] = useState(0);
  const [studentIndex, setStudentIndex] = useState(0);

  return (
    <Fragment>
      <h1
        style={{
          textAlign: "center",
          fontFamily: "'Jost'",
          color: "black",
        }}
      >
        Browse Our Students
      </h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          padding: "20px",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Jost', sans-serif",
        }}
      >
        <button
          onClick={() =>
            setStudentIndex(
              studentIndex - 1 < 0 ? listOfNames.length - 1 : studentIndex - 1
            )
          }
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "none",
            fontFamily: "'Jost', sans-serif",
            boxShadow: "11px 6px 34px 0px rgba(97,37,37,0.75)",
          }}
        >
          Previous Student
        </button>
        <Namecard
          data={listOfNames[studentIndex]}
          style={{ flex: "1 0 21%" }}
        />
        <button
          onClick={() =>
            setStudentIndex((studentIndex + 1) % listOfNames.length)
          }
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "5px",
            border: "none",
            fontFamily: "'Jost', sans-serif",
            boxShadow: "11px 6px 34px 0px rgba(97,37,37,0.75)",
          }}
        >
          Next Student
        </button>
      </div>
    </Fragment>
  );
}

export default App;
