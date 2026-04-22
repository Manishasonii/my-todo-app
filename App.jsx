import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    setTasks([...tasks, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f3f4f6"
    }}>
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "350px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{ textAlign: "center" }}>My TODO List</h1>

        <form onSubmit={addTask} style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task"
            style={{ flex: 1, padding: "8px" }}
          />
          <button style={{ padding: "8px", background: "blue", color: "white" }}>
            Add
          </button>
        </form>

        <ul style={{ marginTop: "15px" }}>
          {tasks.map((t, index) => (
            <li key={index} style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px"
            }}>
              {t}
              <button onClick={() => deleteTask(index)} style={{ color: "red" }}>
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;