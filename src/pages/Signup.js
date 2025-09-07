import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [msg, setMsg] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const { data } = await API.post("/auth/register", form);
      login(data.token, data.user);
      navigate("/");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="container">
      <div className="form">
        <h2 style={{ marginTop: 0 }}>Create your account</h2>
        <form onSubmit={submit}>
          <div style={{ marginBottom: 12 }}>
            <label>Name</label>
            <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Email</label>
            <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>Password</label>
            <input type="password" className="input" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
          </div>
          <button className="btn primary" type="submit">Sign up</button>
          {msg && <div className="error">{msg}</div>}
        </form>
      </div>
    </div>
  );
}
