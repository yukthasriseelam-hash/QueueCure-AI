export default function QueueBoard({
 queue,
 currentToken
}) {

 return (

  <div className="queue-board">

   <h2>Live Queue</h2>

   {currentToken && (

    <div className="token current">

      {currentToken.token} • {currentToken.name}

      <span
       style={{
        float: "right",
        fontWeight: "bold"
       }}
      >
       CURRENT
      </span>

    </div>

   )}

   {queue
    .filter(
      patient =>
       patient.status === "waiting"
    )
    .map(patient => (

     <div
      key={patient.token}
      className="token"
     >

      {patient.token} • {patient.name}

     </div>

   ))}

   {queue.length === 0 && (

    <div
      style={{
        padding: "20px",
        textAlign: "center",
        opacity: 0.7
      }}
    >

      No patients in queue

    </div>

   )}

  </div>

 );

}