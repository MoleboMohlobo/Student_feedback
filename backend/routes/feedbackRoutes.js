const express = require('express');
const router = express.Router();
const db = require('../db');

// POST — Add Feedback
router.post('/', (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;
  if (!studentName || !courseCode || !comments || rating == null) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const sql = 'INSERT INTO feedback (studentName, courseCode, comments, rating) VALUES (?, ?, ?, ?)';
  db.query(sql, [studentName, courseCode, comments, rating], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ message: 'Feedback added successfully', id: result.insertId });
  });
});

// GET — Retrieve all feedback
router.get('/', (req, res) => {
  db.query('SELECT * FROM feedback ORDER BY id DESC', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// DELETE — Remove feedback (bonus)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM feedback WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Feedback not found' });
    res.json({ message: 'Feedback deleted' });
  });
});

module.exports = router;
