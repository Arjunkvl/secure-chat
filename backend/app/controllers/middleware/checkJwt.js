import jwt from "jsonwebtoken";
import redisClient from "../../database/redis/connection_handler.js";
import genSha from "../auth/jwt_sha_gen.js";
export async function verifyIdentitiy(req, res, next) {
  console.log(req.cookies);

  try {
    jwt.verify(req.cookies.token, process.env.JWT_KEY);
    if (await redisClient.get(genSha(req.cookies.token))) {
      throw "Black List Token";
    }
    next();
  } catch (error) {
    return res.status(401).send("unauthenticated");
  }
}

export async function verifyIdentitiySocket(socket, next) {
  try {
    jwt.verify(socket.handshake.auth.token, process.env.JWT_KEY);
    if (await redisClient.get(genSha(socket.handshake.auth.token))) {
      throw "Black List Token";
    }
    next();
  } catch (error) {
    return;
  }
}
