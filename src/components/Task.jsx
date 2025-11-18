import React, { useState } from "react";
import "./Task.css";

function Dashboard() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  return (
    <div>
      <div className="container">
        <h2>Add Your Tasks</h2>

        <div className="taskbox">
          <input
            type="text"
            placeholder="Schedule your task here..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>ADD</button>
        </div>

        <ul>
          {tasks.map((item, index) => (
            <li key={index}>
              {item}
              <button>Update</button>
              <button>delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
