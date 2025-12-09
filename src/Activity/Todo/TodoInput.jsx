import { useState, useContext } from "react";
import { TodoContext } from "./TodoProvider";

export default function TodoInput() {
  const [text, setText] = useState("");
  const { dispatch } = useContext(TodoContext);

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };

  return (
    <div style={{ marginBottom: "1rem" }}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={handleAdd}>Add Todo</button>
    </div>
  );
}
