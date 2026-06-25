import {
 FaUsers,
 FaClock,
 FaCheckCircle,
 FaTicketAlt
} from "react-icons/fa";

export default function StatsCards({
 queue,
 currentToken,
 avgTime
}) {

 const totalPatients = queue.length;

 const completedPatients =
  queue.filter(
   patient => patient.status === "completed"
  ).length;

 const estimatedWait =
  queue.filter(
   patient => patient.status === "waiting"
  ).length * avgTime;

 return (

  <div className="stats-grid">

   <div className="stat-card blue">

    <FaUsers size={28} />

    <h2>{totalPatients}</h2>

    <p>Total Patients</p>

   </div>

   <div className="stat-card green">

    <FaTicketAlt size={28} />

    <h2>
     {currentToken
      ? currentToken.token
      : "--"}
    </h2>

    <p>Current Token</p>

   </div>

   <div className="card">
  <FaClock />
  <h2>{predictedWait}m</h2>
  <p>AI Predicted Wait</p>
  </div>

   <div className="stat-card cyan">

    <FaCheckCircle size={28} />

    <h2>{completedPatients}</h2>

    <p>Completed</p>

   </div>

  </div>

 );
 <div className="prediction-box">

 <h2>
  🤖 Queue Intelligence
 </h2>

 <p>
  Based on current queue load,
  average consultation duration,
  and patient volume trends,
  predicted waiting time is
  <strong> {predictedWait} minutes</strong>.
 </p>

</div>

}