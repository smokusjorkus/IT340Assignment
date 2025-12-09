import { Fragment } from "react";
import Namecard from "../../Components/Namecard.jsx";
import { useState } from "react";
import SideBar from "../../Components/SideBar/SideBar.jsx";

function NameCardActivity() {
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

  const [studentIndex, setStudentIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const sidebarWidth = 500;

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  // Styling Constants (For cleaner JSX)
  const buttonStyle = {
    padding: "12px 25px",
    fontSize: "1rem",
    borderRadius: "25px", // Rounded pills look
    border: "2px solid #1c4274",
    fontFamily: "'Jost', sans-serif",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    backgroundColor: "transparent",
    color: "#1c4274",
  };

  // Hover/Active effect is typically handled by CSS, but using JavaScript/React
  // for a simple hover effect is complex. I'll rely on pseudo-classes in external CSS.

  return (
    <Fragment>
      <SideBar
        isOpen={isSidebarOpen}
        width={sidebarWidth}
        onClose={toggleSidebar}
      />
      <h1
        style={{
          textAlign: "center",
          fontFamily: "'Jost'",
          color: "#1c4274", // Use a brand color
          fontSize: "2.5rem",
          padding: "30px 0 10px 0",
        }}
      >
        Browse Our Students
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px", // Increased gap
          flexWrap: "wrap",
          padding: "40px 20px",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Jost', sans-serif",
          minHeight: "400px", // Ensures buttons stay near the card
        }}
      >
        <button
          onClick={() =>
            setStudentIndex(
              studentIndex - 1 < 0 ? listOfNames.length - 1 : studentIndex - 1
            )
          }
          style={buttonStyle}
        >
          &larr; Previous Student
        </button>

        {/* Card centered in the middle of the flex layout */}
        <div style={{ flex: "0 0 auto" }}>
          <Namecard data={listOfNames[studentIndex]} />
        </div>

        <button
          onClick={() =>
            setStudentIndex((studentIndex + 1) % listOfNames.length)
          }
          style={buttonStyle}
        >
          Next Student &rarr;
        </button>
      </div>
    </Fragment>
  );
}

export default NameCardActivity;
