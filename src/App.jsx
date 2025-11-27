import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };


  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Todo List</h1>

      <TodoInput onAdd={addTask} />

      <TodoList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </div>
  );
}

const styles = {
  container: {
      maxWidth: "400px",
       margin: "0 auto",
       marginTop: "50px",
       background: "#f9f9f9",
       padding: "20px",
       borderRadius: "12px",
       boxShadow: "0 0 10px rgba(0,0,0,0.1)",
       display: "flex",
       flexDirection: "column",
       alignItems: "center"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  }
};
