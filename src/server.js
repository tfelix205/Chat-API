const dotenv = require("dotenv");
dotenv.config();

const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");
const socketLogic = require("./socket/socket");
const { Server } = require("socket.io");


connectDB();


const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*"}
});

socketLogic(io);

server.listen(5000, () => console.log("Server is running on port 5000")
);