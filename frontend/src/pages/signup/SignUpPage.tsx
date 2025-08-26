import { Link } from "react-router-dom";
import InputBar from "../components/InputBar";
import { useState } from "react";
import { SignUp } from "../../controllers/authController/signin-controller";

function SignUpPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [username, setUsername] = useState("");
  return (
    <>
      <div className="text-end p-10">
        <Link to={"/signin"}>Sign In</Link>
      </div>
      <div className="flex flex-col items-center justify-center w-full h-screen">
        <div className="w-100">
          <h1 className="text-5xl mb-10">Sign Up</h1>
          <div className="flex justify-center flex-col gap-2 mb-5">
            <label htmlFor="email-input">Name</label>
            <InputBar
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
              }}
            />
          </div>
          <div className="flex justify-center flex-col gap-2">
            <label htmlFor="pass-input">Email</label>
            <InputBar
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
          </div>
          <div className="flex justify-center flex-col gap-2">
            <label htmlFor="pass-input">Username</label>
            <InputBar
              type="username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
          </div>
          <div className="flex justify-center flex-col gap-2">
            <label htmlFor="pass-input">Password</label>
            <InputBar
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <div className="flex justify-center flex-col gap-2">
            <label htmlFor="pass-input">Confirm Password</label>
            <InputBar
              type="password"
              value={conPassword}
              onChange={(e) => {
                setConPassword(e.target.value);
              }}
            />
          </div>
          <button
            className="border-2 rounded-2xl p-2 w-full"
            onClick={async () =>
              await SignUp({ username: username, password, email, name })
            }
          >
            Sign In
          </button>
        </div>
      </div>
    </>
  );
}

export default SignUpPage;
