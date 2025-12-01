function ToDoListCard({ data }) {
  const cardStyle = {
    border: "2px solid red",
    margin: "5px" 
  };

  const textStyle = {
    fontFamily: "'Jost', sans-serif",
    fontWeight: "bold",
    color: "white",
    margin: 0,
    padding: "10px",
    boxSizing: "border-box"
  };

  return (
   <div style={cardStyle}>
   <h1>Task</h1>
   <p style={textStyle}>{data.task}</p>
   <button>Remove</button>
   </div>
  );
}

export default ToDoListCard;
