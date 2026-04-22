import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task Function
  const addTask = () => {
    if (!task) return;

    setTasks([...tasks, { text: task, time: time }]);
    setTask("");
    setTime("");
  };

  // Delete Task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My To-Do App</h1>

      {/* Input Fields */}
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        style={{ marginLeft: "10px" }}
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add
      </button>

      {/* Task List */}
      <div style={{ marginTop: "20px" }}>
        {tasks.map((t, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              color: "white",
              padding: "10px",
              borderRadius: "10px",
              margin: "10px auto",
              width: "300px",
            }}
          >
            <p>{t.text}</p>
            <small>{t.time}</small>

            <br />

            <button
              onClick={() => deleteTask(index)}
              style={{
                marginTop: "5px",
                background: "red",
                color: "white",
                border: "none",
                padding: "5px",
                borderRadius: "5px",
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;