import genSha from "../../controllers/auth/jwt_sha_gen.js";
import redisClient from "./connection_handler.js";
import jwt from "jsonwebtoken";

export async function blacklistToken(token) {
  var seconds = new Date() / 1000;
  const sha = genSha(token);
  try {
    const decoded = jwt.decode(token);
  } catch (error) {
    return;
  }
  let ttl = decoded.exp - seconds;
  ttl = Math.trunc(ttl);
  console.log(ttl);
  await redisClient.set(sha, "true", { EX: ttl, NX: true });
}
