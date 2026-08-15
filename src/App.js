import React from "react";
import Counter from "./components/Counter.js"; 

// Static issues data
const issues = [
  { id: 1, title: "Bug in Login", description: "Fix login button not working", status: "Open" },
  { id: 2, title: "UI Fix", description: "Align header text properly", status: "Closed" },
  { id: 3, title: "Performance Issue", description: "Optimize API calls for dashboard", status: "Open" }
];

// IssueList Component
const IssueList = ({ issues }) => {
  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2>Issue Tracker</h2>

      {issues.map((issue) => (
        <div
          key={issue.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "10px",
            margin: "10px 0",
            backgroundColor: issue.status === "Open" ? "#fff3b5" : "#c8f7c5"
          }}
        >
          <h3>{issue.title}</h3>
          <p>{issue.description}</p>
          <strong>Status: {issue.status}</strong>
        </div>
      ))}
    </div>
  );
};

// App Component
function App() {
  return (
    <div>
      <IssueList issues={issues} />
      <Counter />
    </div>
  );
}

export default App;