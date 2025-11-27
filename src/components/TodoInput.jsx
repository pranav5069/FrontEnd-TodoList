import { useState } from "react";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <div style={styles.inputRow}>
      <input
        style={styles.input}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        placeholder="Add a task..."
      />
      <button style={styles.addBtn} onClick={handleAdd}>Add</button>
    </div>
  );
}

const styles = {
  inputRow: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  addBtn: {
    padding: "10px 16px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer"
  }
};
