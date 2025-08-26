import { useState } from "react";
import { SignIn } from "../../controllers/authController/signin-controller";
import InputBar from "../components/InputBar";
import { Link } from "react-router-dom";

function SignInPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  return (
    <>
      <div className="text-end p-10">
        <Link to={"/signup"}>Sign Up</Link>
      </div>
      <div className="flex flex-col items-center justify-center w-full h-screen">
        <div className="w-100">
          <h1 className="text-5xl mb-10">Sign In</h1>
          <div className="flex justify-center flex-col gap-2 mb-5">
            <label htmlFor="username-input">Username</label>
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
          <button
            className="border-2 rounded-2xl p-2 w-full"
            onClick={async () =>
              await SignIn({ username: username, password: password })
            }
          >
            Sign In
          </button>
        </div>
      </div>
    </>
  );
}

export default SignInPage;
