function Namecard({ data }) {
  const cardStyle = {
    border: "2px solid black",
    borderRadius: "10px",
    width: "300px",
    height: "300px",
    boxShadow: "11px 6px 34px 0px rgba(97,37,37,0.75)",
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#e1e6e2",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "4px",
  };

  const textStyle = {
    fontFamily: "'Jost', sans-serif",
    fontWeight: "bold",
    color: "#000000",
    margin: 0,
  };

  return (
    <div style={cardStyle}>
      <h3 style={textStyle}>{data.studName}</h3>
      <p style={textStyle}>{data.course}</p>
      <p style={textStyle}>{data.year}</p>
    </div>
  );
}

export default Namecard;
