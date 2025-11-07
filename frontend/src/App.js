import React, { useState, useEffect } from "react";

const API = "http://localhost:4000";

export default function App() {
  const [feedback, setFeedback] = useState([]);
  const [form, setForm] = useState({ name: "", message: "" });

  useEffect(() => {
    fetch(`${API}/api/feedback`).then(r => r.json()).then(setFeedback);
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setFeedback([data, ...feedback]);
    setForm({ name: "", message: "" });
  };

  return (
    <div style={{
      maxWidth: 800,
      margin: "50px auto",
      fontFamily: "Segoe UI, sans-serif",
      backgroundColor: "#f8f9fb",
      padding: "30px",
      borderRadius: "12px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
    }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>🎓 Student Feedback System</h1>

      {/* Form Box */}
      <div style={{
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginBottom: "30px"
      }}>
        <h2 style={{ marginBottom: "15px", color: "#444" }}>Submit Feedback</h2>
        <form onSubmit={submit}>
          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            style={{
              width: "100%",
              padding: "10px",
              fontSize: "16px",
              marginBottom: "15px",
              borderRadius: "6px",
              border: "1px solid #ccc"
            }}
          />
          <textarea
            placeholder="Your Feedback"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
            rows="4"
            style={{
              width: "100%",
              padding: "10px",
              fontSize: "16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              marginBottom: "15px",
              resize: "vertical"
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              fontSize: "16px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {/* Feedbacks Box */}
      <div style={{
        backgroundColor: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
      }}>
        <h2 style={{ color: "#444", marginBottom: "15px" }}>Feedbacks</h2>
        {feedback.length === 0 ? (
          <p style={{ color: "#777" }}>No feedback yet. Be the first to share!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {feedback.map((f) => (
              <li
                key={f.id}
                style={{
                  backgroundColor: "#f6f8fa",
                  padding: "12px 15px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                  border: "1px solid #e0e0e0"
                }}
              >
                <strong style={{ color: "#222" }}>{f.name}</strong>
                <p style={{ margin: "5px 0", color: "#555" }}>{f.message}</p>
                <small style={{ color: "#888" }}>
                  {new Date(f.date).toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
