const express = require("express");
const http = require("http");
const mongoose = require("mongoose");
const cors = require("cors");
const { Server } = require("socket.io");
require("dotenv").config();

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is missing. Set it in server/.env");
  process.exit(1);
}

const todoRoutes = require("./routes/todoRoute");
const authRoutes = require("./routes/authRoute");
const connectDB = require("./config/db");
const { initSocket } = require("./config/socket");
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

const server = http.createServer(app);

initSocket(server);

// ROUTES (auth is public; todos require Bearer JWT)
app.use("/api/auth", authRoutes);
app.use("/api/todo", todoRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});