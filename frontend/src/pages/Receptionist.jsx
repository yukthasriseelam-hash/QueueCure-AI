import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaTicketAlt,
  FaBell,
  FaHome,
  FaChartLine,
  FaCog
} from "react-icons/fa";

export default function Receptionist() {

  const [queue, setQueue] = useState([]);
  const [currentToken, setCurrentToken] = useState(null);
  const [patientName, setPatientName] = useState("");
  const [priority, setPriority] = useState("normal");
  const [avgTime, setAvgTime] = useState(5);

  useEffect(() => {
    loadQueue();
  }, []);

  const loadQueue = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/queue"
      );

      setQueue(res.data.queue);
      setCurrentToken(res.data.currentToken);
      setAvgTime(res.data.avgConsultationTime);

    } catch (err) {
      console.log(err);
    }
  };

  const addPatient = async () => {

    if (!patientName.trim()) return;

    await axios.post(
      "http://localhost:5000/patients",
      {
        name: patientName,
        priority: priority
      }
    );

    setPatientName("");
    setPriority("normal");

    loadQueue();
  };

  const callNext = async () => {

    try {

      await axios.post(
        "http://localhost:5000/call-next"
      );

      loadQueue();

    } catch (err) {
      alert("No waiting patients");
    }
  };

  const waitingPatients =
    queue.filter(
      p => p.status === "waiting"
    );

  const completedPatients =
    queue.filter(
      p => p.status === "completed"
    );

  const predictedWait =
    waitingPatients.length * avgTime;

  return (

    <div className="dashboard">

      {/* Sidebar */}

      <div className="sidebar">

        <div className="logo-section">

          <div className="logo-box">
            QC
          </div>

          <div>
            <h2>Queue Cure</h2>
            <p>Healthcare Intelligence</p>
          </div>

        </div>

        <div className="menu">

          <div className="menu-item active">
            <FaHome />
            Dashboard
          </div>

          <div className="menu-item">
            <FaUsers />
            Patients
          </div>

          <div className="menu-item">
            <FaTicketAlt />
            Queue
          </div>

          <div className="menu-item">
            <FaChartLine />
            Analytics
          </div>

          <div className="menu-item">
            <FaCog />
            Settings
          </div>

        </div>

      </div>

      {/* Main */}

      <div className="main">

        <div className="topbar">

          <div>
            <h1>Welcome back, Yuktha 👋</h1>
            <p>AI Powered Clinic Queue Management</p>
          </div>

          <div className="right-section">

            <div className="notification">
              <FaBell />
            </div>

            <div className="live">
              LIVE
            </div>

          </div>

        </div>

        {/* Hero */}

        <div className="hero">

          <div>

            <h1>Queue Cure AI</h1>

            <h2>
              Real-Time Patient Flow Intelligence
            </h2>

            <p>
              Reduce waiting times and improve
              clinic efficiency using smart queue
              management and AI predictions.
            </p>

            <button>
              Live Analytics
            </button>

          </div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/2967/2967350.png"
            alt="hospital"
          />

        </div>

        {/* Actions */}

        <div className="actions">

          <input
            value={patientName}
            onChange={(e) =>
              setPatientName(e.target.value)
            }
            placeholder="Enter patient name"
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
          >

            <option value="normal">
              Normal Patient
            </option>

            <option value="emergency">
              Emergency Patient 🚑
            </option>

          </select>

          <button
            className="add-btn"
            onClick={addPatient}
          >
            Add Patient
          </button>

          <button
            className="next-btn"
            onClick={callNext}
          >
            Call Next
          </button>

        </div>

        {/* Stats */}

        <div className="stats">

          <div className="card">
            <FaUsers />
            <h2>{queue.length}</h2>
            <p>Total Patients</p>
          </div>

          <div className="card">
            <FaTicketAlt />
            <h2>
              {
                currentToken
                  ? currentToken.token
                  : "--"
              }
            </h2>
            <p>Current Token</p>
          </div>

          <div className="card">
            <FaClock />
            <h2>{predictedWait}m</h2>
            <p>AI Predicted Wait</p>
          </div>

          <div className="card">
            <FaCheckCircle />
            <h2>{completedPatients.length}</h2>
            <p>Completed</p>
          </div>

        </div>

        {/* AI Prediction */}

        <div className="prediction-box">

          <h2>
            🤖 Queue Intelligence
          </h2>

          <p>
            Current estimated waiting time:
            <strong>
              {" "}
              {predictedWait} minutes
            </strong>
            {" "}
            based on queue load and consultation trends.
          </p>

        </div>

        {/* Lower Grid */}

        <div className="bottom-grid">

          <div className="queue-box">

            <h2>Live Queue</h2>

            {queue.map((patient) => (

              <div
                key={patient.token}
                className={
                  patient.status === "current"
                    ? "token active-token"
                    : patient.priority === "emergency"
                    ? "token emergency-token"
                    : "token"
                }
              >

                {patient.token}
                {" • "}
                {patient.name}

                {patient.priority === "emergency" &&
                  " 🚑 PRIORITY"}

              </div>

            ))}

          </div>

          <div className="activity-box">

            <h2>Queue Summary</h2>

            <p>
              Waiting Patients:
              {" "}
              {waitingPatients.length}
            </p>

            <br />

            <p>
              Completed:
              {" "}
              {completedPatients.length}
            </p>

            <br />

            <p>
              Avg Consultation:
              {" "}
              {avgTime} mins
            </p>

            <br />

            <p>
              Current Token:
              {" "}
              {
                currentToken
                  ? currentToken.token
                  : "--"
              }
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}