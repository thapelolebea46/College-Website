import { useState } from "react";
import "./Status.scss";

const statuses = ["Pending", "Approved", "Rejected"];

const Status = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const checkStatus = () => {
    setLoading(true);
    setStatus(null);

    setTimeout(() => {
      const randomStatus =
        statuses[Math.floor(Math.random() * statuses.length)];
      setStatus(randomStatus);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="status-container">
      <h1>Application Status</h1>

      <div className="status-card">
        <input placeholder="ID Number" />
        <input placeholder="Student Number" />

        <button onClick={checkStatus}>Check Status</button>

        {loading && <div className="loader"></div>}

        {status && (
          <div className={`status-result ${status.toLowerCase()}`}>
            <p>Application Status:</p>
            <h2>{status}</h2>
          </div>
        )}
      </div>
    </div>
  );
};

export default Status;
