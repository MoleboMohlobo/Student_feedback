import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [feedbackList, setFeedbackList] = useState([]);

  const handleFeedbackSubmit = (newFeedback) => {
    setFeedbackList([newFeedback, ...feedbackList]);
  };

  const handleDelete = (index) => {
    const updatedList = feedbackList.filter((_, i) => i !== index);
    setFeedbackList(updatedList);
  };

  return (
    <div>
      <div className="navbar">Student Feedback System</div>
      <div className="App">
        <FeedbackForm onFeedbackSubmit={handleFeedbackSubmit} />
        <Dashboard feedbackList={feedbackList} onDelete={handleDelete} />
      </div>
    </div>
  );
}

export default App;
