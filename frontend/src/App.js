import { useState } from "react";
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const API = "http://localhost:5000/api/v1";

  const login = async () => {
    setLoading(true);
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    setLoading(false);

    if (data.token) {
      localStorage.setItem("token", data.token);
      setToken(data.token);
    } else {
      setMessage(data.message || "Login failed");
    }
  };

  const getTasks = async () => {
    const res = await fetch(`${API}/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setTasks(data);
  };

  const createTask = async () => {
    if (!title || !description) {
      setMessage("Please fill all fields");
      return;
    }

    setLoading(true);
    await fetch(`${API}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description })
    });

    setLoading(false);
    setTitle("");
    setDescription("");
    setMessage("✅ Task created successfully!");
    getTasks();

    setTimeout(() => setMessage(""), 2000);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return (
      <div className="container">
        <div className="card">
          <h2>Login</h2>

          {message && <div className="message">{message}</div>}

          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button onClick={login} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card dashboard">
        <h2>Dashboard</h2>

        <button className="logout" onClick={logout}>
          Logout
        </button>

        <button onClick={getTasks}>Load Tasks</button>

        <h3>Create Task</h3>

        {message && <div className="message">{message}</div>}

        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button onClick={createTask} disabled={loading}>
          {loading ? "Creating..." : "Create Task"}
        </button>

        <h3>Your Tasks</h3>
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <strong>{task.title}</strong>
              <br />
              <span>{task.description}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
