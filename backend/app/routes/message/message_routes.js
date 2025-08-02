import express from "express";

const messageRouter = express.Router();

messageRouter.get("/messages",(req,res)=>{
    return res.status(200).send("verified!");
});

export default messageRouter;