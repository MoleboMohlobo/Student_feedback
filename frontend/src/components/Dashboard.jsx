import React from "react";

function Dashboard({ feedbackList, onDelete }) {
  return (
    <div className="dashboard">
      <h2>Feedback Dashboard</h2>
      {feedbackList.length === 0 ? (
        <p style={{ textAlign: "center" }}>No feedback yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Course Code</th>
              <th>Comments</th>
              <th>Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {feedbackList.map((fb, index) => (
              <tr key={index}>
                <td>{fb.studentName}</td>
                <td>{fb.courseCode}</td>
                <td>{fb.comments}</td>
                <td>{fb.rating}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;
