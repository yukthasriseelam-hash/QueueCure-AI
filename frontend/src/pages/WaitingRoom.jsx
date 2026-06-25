import { useEffect, useState } from "react";
import axios from "axios";

export default function WaitingRoom() {

  const [queueData, setQueueData] = useState({
    queue: [],
    currentToken: null,
    avgConsultationTime: 5,
  });

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 2000);
    return () => clearInterval(interval);
  }, []);

  const fetchQueue = async () => {
    try {
      const res = await axios.get("http://localhost:5000/queue");
      setQueueData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const waitingPatients =
    queueData.queue.filter(
      (p) => p.status === "waiting"
    );

  return (
    <div className="waiting-page">

      <div className="waiting-container">

        <h1 className="waiting-title">
          Queue Cure Live Waiting Room
        </h1>

        <p className="waiting-subtitle">
          Real-Time Queue Visibility For Patients
        </p>

        <div className="now-serving">

          <span>NOW SERVING</span>

          <h2>
            {queueData.currentToken
              ? queueData.currentToken.token
              : "--"}
          </h2>

          <p>
            {queueData.currentToken
              ? queueData.currentToken.name
              : "Waiting For First Patient"}
          </p>

        </div>

        <div className="waiting-stats">

          <div className="waiting-card">
            <h3>Patients Ahead</h3>
            <h2>{waitingPatients.length}</h2>
          </div>

          <div className="waiting-card">
            <h3>Estimated Wait</h3>
            <h2>
              {waitingPatients.length *
                queueData.avgConsultationTime} mins
            </h2>
          </div>

          <div className="waiting-card">
            <h3>Average Consultation</h3>
            <h2>
              {queueData.avgConsultationTime} mins
            </h2>
          </div>

        </div>

        <div className="upcoming-box">

          <h3>Upcoming Tokens</h3>

          {waitingPatients.length === 0 ? (
            <p>No patients in queue</p>
          ) : (
            waitingPatients.map((patient) => (
              <div
                key={patient.token}
                className="upcoming-token"
              >
                {patient.token} • {patient.name}
              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
}