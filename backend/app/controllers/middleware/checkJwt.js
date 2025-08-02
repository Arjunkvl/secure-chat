import jwt from "jsonwebtoken";
import redisClient from "../../database/redis/connection_handler.js";
import genSha from "../auth/jwt_sha_gen.js";
export default async function verifyIdentitiy(req, res, next) {
  try {
    jwt.verify(req.cookies.token, process.env.JWT_KEY);
    if(await redisClient.get(genSha(req.cookies.token))){
      throw "Black List Token";
    }
    next();
  } catch (error) {
    return res.status(401).send("unauthenticated");
  }
}
