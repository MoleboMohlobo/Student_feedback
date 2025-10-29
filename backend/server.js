import express from "express";
import cors from "cors";
import { db } from "./db.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Test DB connection
db.connect((err) => {
  if (err) console.log("DB Connection Failed:", err);
  else console.log("DB Connected Successfully");
});

// POST - Add feedback
app.post("/feedback", (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;
  const query =
    "INSERT INTO Feedback (studentName, courseCode, comments, rating) VALUES (?, ?, ?, ?)";
  db.query(query, [studentName, courseCode, comments, rating], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Feedback submitted successfully" });
  });
});

// GET - Get all feedback
app.get("/feedback", (req, res) => {
  const query = "SELECT * FROM Feedback";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
