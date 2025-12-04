const express = require("express");
const cors = require("cors")
const uploadRoutes = require("./routes/upload");
const messageRoutes = require("./routes/messages");
const authRoutes = require("./routes/auth");
const conversationRoutes = require("./routes/conversations")


const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));


app.use("/api/upload", uploadRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/conversations", conversationRoutes);


module.exports = app;