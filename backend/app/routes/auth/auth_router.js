import express from "express";
import {
  signin,
  signup,
  logout,
} from "../../controllers/auth/auth_controller.js";
const authRouter = express.Router();

authRouter.post("/signin", (req, res) => signin(req, res));
authRouter.post("/signup", (req, res) => signup(req, res));
authRouter.get("/logout", (req, res) => logout(req, res));

export default authRouter;
