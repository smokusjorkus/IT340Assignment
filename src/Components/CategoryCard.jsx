function CategoryCard({ category }) {
  const cardStyle = {
    border: "2px solid black",
    borderRadius: "10px",
    width: "200px",
    height: "200px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "5px 5px 15px rgba(0, 0, 0, 0.3)",
    transition: "transform 0.2s",
    backgroundColor: "#f0f0f0",
  };

  const textStyle = {
    fontFamily: "'Asimovian', sans-serif",
    fontSize: "14px",
    color: "black",
    textAlign: "center",
    margin: "0",
    padding: "10px",
  };

  const imgStyle = {
    width: "50px",
    height: "50px",
    borderRadius: "5px",
    objectFit: "cover",
    marginBottom: "10px",
    boxShadow: "2px 2px 8px rgba(0, 0, 0, 0.2)",
    objectFit: "contain",
  };

  return (
    <div style={cardStyle}>
      <img src={category.image} alt={category.Category} style={imgStyle} />
      <div>
        <h3 style={textStyle}>{category.Category}</h3>
      </div>
    </div>
  );
}

export default CategoryCard;
