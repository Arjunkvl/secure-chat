import express from "express";

const messageRouter = express.Router();

messageRouter.get("/", (req, res) => {
  return res.status(200).send("verified!");
  3;
});

export default messageRouter;
