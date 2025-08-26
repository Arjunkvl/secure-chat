import mongoClient from "./connection_handler.js";
import bcrypt from "bcrypt";
import { dbName } from "./connection_handler.js";
import jwt from "jsonwebtoken";

export async function loginAndGenToken({ username, password }) {
  const result = await mongoClient
    .db(dbName)
    .collection("user")
    .findOne({ username: username });
  console.log(password);
  const isValid = await bcrypt.compare(password, result.password);
  if (isValid) return genJWT(result._id);
  else return "";
}
export async function createNewUser(user) {
  try {
    const status = await mongoClient
      .db(dbName)
      .collection("user")
      .insertOne(user);
    return genJWT(status.insertedId);
  } catch (error) {
    console.log(error);
  }
}

export async function isUserAvil(username) {
  const result = await mongoClient
    .db(dbName)
    .collection("user")
    .findOne({ username: username });

  if (result === null) {
    return true;
  }
  return false;
}

export async function genJWT(id) {
  return jwt.sign({ id }, process.env.JWT_KEY, { expiresIn: 86400 });
}
