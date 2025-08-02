import express from "express";
import authRouter from "./routes/auth/auth_router.js";
import cookieParser from "cookie-parser";
import verifyIdentitiy from "./controllers/middleware/checkJwt.js";
import messageRouter from "./routes/message/message_routes.js";
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/secure/data", verifyIdentitiy, messageRouter);
app.use("/api/auth/", authRouter);
app.use((req, res, next) => {
  return res.status(404).send("the requested thing is not in the server");
});
app.listen(2255);
