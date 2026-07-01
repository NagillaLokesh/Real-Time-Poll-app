const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  },
});

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// Make io available in controllers
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
const authRoutes = require("./src/routes/authRoutes");
const pollRoutes = require("./src/routes/pollRoutes");
const dashboardRoutes = require("./src/routes/dashboardRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/polls", pollRoutes);
app.use("/api/dashboard", dashboardRoutes);

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Socket Events
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

io.on("connection", (socket) => {
  console.log(
    "User Connected:",
    socket.id
  );

  socket.on("disconnect", () => {
    console.log(
      "User Disconnected"
    );
  });
});