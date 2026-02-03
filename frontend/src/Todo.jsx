import React, { useState, useEffect } from 'react';
import './Todocss.css';

function Todo() {
  const [Task, setTask] = useState("");
  const [Time, setTime] = useState("");
  const [item, setItem] = useState([]); // all todos from DB
  const [complete, setComplete] = useState("");
  const [Error, setError] = useState("");
  const [Edit, setEdit] = useState(-1);
  const [EditTask, seteditTask] = useState("");
  const [EditTime, seteditTime] = useState("");

  const api = "http://localhost:8000/api";

  // Function to sort todos by Time (HH:MM)
  const sortByTime = (todos) => {
    return todos.sort((a, b) => {
      if (!a.Time) return 1;  // push tasks with empty time to bottom
      if (!b.Time) return -1;
      return a.Time.localeCompare(b.Time);
    });
  };

  // Fetch all tasks from DB
  const fetchTodos = async () => {
    try {
      const res = await fetch(api + "/list");
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setItem(sortByTime(data)); // sort tasks by time before setting state
    } catch (err) {
      setError("Server error: unable to fetch todos");
    }
  };

  // Load todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Delete a task
  const Delete = async (id) => {
    try {
      const res = await fetch(`${api}/delete/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItem(sortByTime(item.filter(v => v._id !== id)));
        setComplete("Item successfully deleted");
        setError("");
      } else {
        setError("Unable to delete todo");
      }
    } catch {
      setError("Server error");
    }
  };

  // Update a task
  const update = async (id) => {
    try {
      const res = await fetch(`${api}/update/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Task: EditTask, Time: EditTime })
      });
      if (res.ok) {
        const updated = item.map(v => v._id === id ? { ...v, Task: EditTask, Time: EditTime } : v);
        setItem(sortByTime(updated)); // sort after update
        setEdit(-1);
        setComplete("Item updated successfully");
        setError("");
      } else {
        setError("Failed to update task");
      }
    } catch {
      setError("Server error");
    }
  };

  // Add a new task
  const Add = async () => {
    if (Task.trim() === "") {
      setError("Task cannot be empty");
      return;
    }

    try {
      const res = await fetch(api + "/create", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Task, Time })
      });
      const data = await res.json();
      if (res.ok) {
        setItem(sortByTime([...item, data])); // sort after adding
        setComplete("Item added successfully");
        setError("");
        setTask("");
        setTime("");
      } else {
        setError("Failed to add task");
      }
    } catch {
      setError("Server error");
    }
  };

  return (
    <div className="todo-container">
      <h1>TodoList Application</h1>

      <div className="todo-card">
        <h2>Add Task</h2>
        <input
          type="text"
          placeholder="Enter the task"
          value={Task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="time"
          value={Time}
          onChange={(e) => setTime(e.target.value)}
        />
        {complete && <p className="message message-success">{complete}</p>}
        {Error && <p className="message message-error">{Error}</p>}
        <button className="add-btn" onClick={Add}>Add Task</button>
      </div>

      <ul className="todo-list">
        {item.map(v => (
          <li key={v._id} className="todo-item">
            {Edit === v._id ? (
              <div className="todo-edit">
                <input value={EditTask} onChange={(e) => seteditTask(e.target.value)} />
                <input type="time" value={EditTime} onChange={(e) => seteditTime(e.target.value)} />
              </div>
            ) : (
              <div className="todo-text">
                <p className="task">{v.Task}</p>
                <p className="time">{v.Time}</p>
              </div>
            )}

            <div className="flex gap-2">
              {Edit === v._id ? (
                <button className="action-btn save-btn" onClick={() => update(v._id)}>Save</button>
              ) : (
                <>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => {
                      setEdit(v._id);
                      seteditTask(v.Task);
                      seteditTime(v.Time);
                    }}
                  >
                    Edit
                  </button>
                  <button className="action-btn delete-btn" onClick={() => Delete(v._id)}>Delete</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
