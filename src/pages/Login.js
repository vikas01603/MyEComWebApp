import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const { data } = await API.post("/auth/login", form);
      login(data.token, data.user);
      navigate("/");
    } catch (e) {
      setMsg("Invalid email or password");
    }
  };

  return (
    <div className="container">
      <div className="form">
        <h2 style={{ marginTop: 0 }}>Welcome back</h2>
        <form onSubmit={submit}>
          <div style={{ marginBottom: 12 }}>
            <label>Email</label>
            <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Password</label>
            <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          </div>
          <button className="btn primary" type="submit">Login</button>
          {msg && <div className="error">{msg}</div>}
        </form>
      </div>
    </div>
  );
}
