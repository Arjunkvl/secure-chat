import {
  createNewUser,
  loginAndGenToken,
  isUserAvil,
} from "../../database/mongodb/auth_actions.js";
import { cookieOptions } from "../../controllers/auth/constants.js";
import User from "../../models/user_model.js";
import redisClient from "../../database/redis/connection_handler.js";
import bcrypt from "bcrypt";
import { emailRegex } from "./constants.js";
import genSha from "./jwt_sha_gen.js";
import { blacklistToken } from "../../database/redis/actions.js";

export async function signup(req, res) {
  if (req.body.name === "") {
    return res.status(400).send("name is not valid");
  }
  //checking for password length;
  if (req.body.password.length < 6) {
    return res.status(400).send("password is weak");
  }
  //validating email;
  if (!emailRegex.test(req.body.email)) {
    return res.status(400).send("invalid email");
  }
  //checking username avilability;
  if (!(await isUserAvil(req.body.username))) {
    return res.status(400).send("username not avilable");
  }

  const user = new User({
    name: req.body.name,
    email: req.body.email,
    password: await bcrypt.hash(req.body.password, 10),
    username: req.body.username,
  });

  // adding the user into data base;
  const token = await createNewUser(user);
  res.cookie("token", token, cookieOptions);
  return res.status(200).send("signed in");
}

//login mechanish just checking the username and password
//them send the client a jwt.
export async function signin(req, res) {
  const token = await loginAndGenToken({
    username: req.body.username,
    password: req.body.password,
  });
  if (token === "") return res.status(401).send("invalid credentials");
  res.cookie("token", token, cookieOptions);
  console.log("signed in");
  return res.status(200).send("logged in");
}
export function logout(req, res) {
  blacklistToken(req.cookies.token);
  return res.status(200).send("set!");
}
