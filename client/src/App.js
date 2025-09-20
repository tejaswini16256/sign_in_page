import { useState, useEffect } from "react";
import axios from "axios";

// Simple component for Register
function Register({ onRegistered }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registered Successfully! Please login.");
      onRegistered(); // switch to login
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Register</button>
    </form>
  );
}

// Simple component for Login
function Login({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login Successful!");
      onLogin(); // switch to dashboard
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Login</button>
    </form>
  );
}

// Dashboard: fetches protected data
function Dashboard({ onLogout }) {
  const [data, setData] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:5000/api/protected", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => setData(res.data.msg))
      .catch(err => {
        console.log(err);
        alert("Unauthorized! Please login again.");
        onLogout();
      });
  }, [onLogout]);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Protected message from backend:</p>
      <h3>{data}</h3>
      <button onClick={() => { localStorage.removeItem("token"); onLogout(); }}>Logout</button>
    </div>
  );
}

// Main App
function App() {
  const [page, setPage] = useState("login"); // login, register, dashboard

  return (
    <div>
      <h1>MERN Website</h1>
      {page === "register" && <Register onRegistered={() => setPage("login")} />}
      {page === "login" && <Login onLogin={() => setPage("dashboard")} />}
      {page === "dashboard" && <Dashboard onLogout={() => setPage("login")} />}
      
      {page !== "dashboard" && (
        <p>
          {page === "login" ? (
            <>Don't have an account? <button onClick={() => setPage("register")}>Register</button></>
          ) : (
            <>Already have an account? <button onClick={() => setPage("login")}>Login</button></>
          )}
        </p>
      )}
    </div>
  );
}

export default App;
