import express from "express";
import http from "http";
import dotenv from "dotenv";
dotenv.config({
  path: "./.env",
});

const app = express();
const server = http.createServer(app);

// Middlewares
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import cors from "cors";

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
import userRouter from "./routes/user.route.js";
import messageRouter from "./routes/message.route.js";

app.use("/", (req, res) => res.send("Hello to vercel"));
app.use("/api/v1/user", userRouter);
app.use("/api/v1/message", messageRouter);

// Error middleware after routes
app.use(errorMiddleware);

// web socket
import { Server } from "socket.io";
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    credentials: true
  }
});

const socketIdUserIdMap = {
  // userId: socketId
};

io.on("connection", (socket) => {
  // console.log(socket.id)
  const userId = socket.handshake.query.userId;

  socketIdUserIdMap[userId] = socket.id;

  io.emit("onlineUsers", Object.keys(socketIdUserIdMap));

  socket.on("disconnect", () => {
    delete socketIdUserIdMap[userId];
    io.emit("onlineUsers", Object.keys(socketIdUserIdMap));
  });
});

const getSocketIdByUserId = (userId) => {
  return socketIdUserIdMap[userId];
};

export { io, getSocketIdByUserId };
export default server;
