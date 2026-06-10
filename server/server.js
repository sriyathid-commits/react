const express = require("express");
const http = require("http");
const cors = require("cors");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// 🔗 MongoDB connection (USE ATLAS or LOCAL)
mongoose.connect("mongodb://127.0.0.1:27017/chatapp");

// 📦 Message Schema
const MessageSchema = new mongoose.Schema({
  user: String,
  message: String,
  time: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", MessageSchema);

// 🔌 Socket logic
io.on("connection", async (socket) => {
  console.log("User connected:", socket.id);

  // send old messages
  const messages = await Message.find();
  socket.emit("load_messages", messages);

  // receive new message
  socket.on("send_message", async (data) => {
    const msg = new Message(data);
    await msg.save();

    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});