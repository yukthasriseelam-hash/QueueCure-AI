const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let queue = [];
let tokenCounter = 1;
let avgConsultationTime = 5;
let currentToken = null;

/* ==========================
   SOCKET BROADCAST
========================== */

function broadcastQueue() {
  io.emit("QUEUE_UPDATED", {
    queue,
    currentToken,
    avgConsultationTime,
  });
}

/* ==========================
   HEALTH CHECK
========================== */

app.get("/", (req, res) => {
  res.send("Queue Cure AI Backend Running 🚀");
});

/* ==========================
   GET QUEUE
========================== */

app.get("/queue", (req, res) => {
  res.json({
    queue,
    currentToken,
    avgConsultationTime,
  });
});

/* ==========================
   ADD PATIENT
========================== */

app.post("/patients", (req, res) => {

  const { name, priority } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      message: "Patient name required",
    });
  }

  const patient = {
    token: `T${tokenCounter++}`,
    name,
    priority: priority || "normal",
    status: "waiting",
    createdAt: new Date(),
  };

  if (patient.priority === "emergency") {
    queue.unshift(patient);
  } else {
    queue.push(patient);
  }

  broadcastQueue();

  res.status(201).json(patient);

});

/* ==========================
   CALL NEXT PATIENT
========================== */

app.post("/call-next", (req, res) => {

  if (currentToken) {
    currentToken.status = "completed";
  }

  const nextPatient = queue.find(
    patient => patient.status === "waiting"
  );

  if (!nextPatient) {

    broadcastQueue();

    return res.status(400).json({
      message: "No waiting patients",
    });
  }

  nextPatient.status = "current";

  currentToken = nextPatient;

  broadcastQueue();

  res.json({
    currentToken,
  });

});

/* ==========================
   UPDATE CONSULTATION TIME
========================== */

app.post("/consultation-time", (req, res) => {

  const { time } = req.body;

  if (!time) {
    return res.status(400).json({
      message: "Time required",
    });
  }

  avgConsultationTime = Number(time);

  broadcastQueue();

  res.json({
    avgConsultationTime,
  });

});

/* ==========================
   ANALYTICS
========================== */

app.get("/analytics", (req, res) => {

  const waiting =
    queue.filter(
      p => p.status === "waiting"
    ).length;

  const completed =
    queue.filter(
      p => p.status === "completed"
    ).length;

  const emergency =
    queue.filter(
      p => p.priority === "emergency"
    ).length;

  const predictedWait =
    waiting * avgConsultationTime;

  res.json({
    totalPatients: queue.length,
    waitingPatients: waiting,
    completedPatients: completed,
    emergencyPatients: emergency,
    predictedWait,
  });

});

/* ==========================
   SOCKET CONNECTION
========================== */

io.on("connection", (socket) => {

  console.log(
    "Connected:",
    socket.id
  );

  socket.emit("QUEUE_UPDATED", {
    queue,
    currentToken,
    avgConsultationTime,
  });

  socket.on("disconnect", () => {
    console.log(
      "Disconnected:",
      socket.id
    );
  });

});

/* ==========================
   SERVER START
========================== */

server.listen(5000, () => {
  console.log(
    "🚀 Server running on port 5000"
  );
});