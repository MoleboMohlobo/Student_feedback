import React, { useState } from "react";

function FeedbackForm({ onFeedbackSubmit }) {
  const [studentName, setStudentName] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [comments, setComments] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName || !courseCode || !comments || !rating) {
      alert("Please fill in all fields.");
      return;
    }

    const newFeedback = { studentName, courseCode, comments, rating };
    onFeedbackSubmit(newFeedback);

    setStudentName("");
    setCourseCode("");
    setComments("");
    setRating("");
  };

  return (
    <div className="feedback-form">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course Code"
          value={courseCode}
          onChange={(e) => setCourseCode(e.target.value)}
        />
        <textarea
          placeholder="Comments"
          value={comments}
          onChange={(e) => setComments(e.target.value)}
        />
        <input
          type="number"
          placeholder="Rating (1–5)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          min="1"
          max="5"
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FeedbackForm;
