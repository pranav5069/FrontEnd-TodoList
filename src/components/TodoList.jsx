import { useState } from "react";

export default function TodoList({ tasks, onToggle, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  function startEditing(task) {
    setEditingId(task.id);
    setEditText(task.text);
  }

  function saveEdit(taskId) {
    const trimmed = editText.trim();
    if (trimmed) {
      onEdit(taskId, trimmed);
    }
    setEditingId(null);
  }

  return (
    <>
      <ul style={styles.list}>
        {tasks.length === 0 && <p style={styles.empty}>No tasks yet!</p>}

        {tasks.map((task) => (
          <li key={task.id} style={styles.item}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />

            {editingId === task.id ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && saveEdit(task.id)}
                style={styles.inputEdit}
                autoFocus
              />
            ) : (
              <span
                style={{
                  ...styles.text,
                  textDecoration: task.completed ? "line-through" : "none",
                  opacity: task.completed ? 0.5 : 1,
                }}
              >
                {task.text}
              </span>
            )}

            <button onClick={() => onDelete(task.id)}>✖</button>

            {editingId === task.id ? (
              <button onClick={() => saveEdit(task.id)}>💾</button>
            ) : (
              <button onClick={() => startEditing(task)}>✏️</button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

const styles = {
  list: {
    listStyle: "none",
    marginTop: "20px",
    padding: 0,
  },
  item: {
    display: "flex",
    alignItems: "center",
    background: "white",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    gap: "10px",
    boxShadow: "0 0 4px rgba(0,0,0,0.1)",
  },
  text: { flex: 1 },
  empty: {
    textAlign: "center",
    color: "#777",
  },
  inputEdit: {
    flex: 1,
    padding: "6px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
};
