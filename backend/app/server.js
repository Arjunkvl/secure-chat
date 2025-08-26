import express from "express";
import authRouter from "./routes/auth/auth_router.js";
import cookieParser from "cookie-parser";
import {
  verifyIdentitiy,
  verifyIdentitiySocket,
} from "./controllers/middleware/checkJwt.js";
import messageRouter from "./routes/message/message_routes.js";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.use(verifyIdentitiySocket);

// io.use(cors());
io.on("connection", (socket) => {
  console.log("A user connected");
  // Handle custom event
  socket.on("chat message", (msg) => {
    console.log("Message: " + msg);
    io.emit("chat message", msg); // Broadcast to all clients
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://10.0.0.11:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use("/api/secure/data", verifyIdentitiy, messageRouter);
app.use("/api/auth/", authRouter);
app.use((req, res, next) => {
  return res.status(404).send("the requested thing is not in the server");
});

server.listen(2255,'0.0.0.0');
