const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let feedbackList = [];

app.get("/api/feedback", (req, res) => {
  res.json(feedbackList);
});

app.post("/api/feedback", (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) return res.status(400).json({ error: "Name and message required" });
  const feedback = { id: feedbackList.length + 1, name, message, date: new Date() };
  feedbackList.push(feedback);
  res.status(201).json(feedback);
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = 4000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
