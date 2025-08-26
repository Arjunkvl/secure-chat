import axios from "axios";
axios.defaults.withCredentials = true;

export async function SignIn(signinData: {
  password: string;
  username: string;
}) {
  try {
    await axios.post("http://10.0.0.11:2255/api/auth/signin", {
      password: signinData.password,
      username: signinData.username,
    });
  } catch (error) {
    console.log(error);
  }

  axios.get("http://10.0.0.11:2255/api/secure/data").then((res) => {
    console.log(res);
  });
}

export async function SignUp(signUpData: {
  email: string;
  name: string;
  password: string;
  username: string;
}) {
  try {
    await axios.post("http://10.0.0.11:2255/api/auth/signup", {
      password: signUpData.password,
      username: signUpData.username,
      email: signUpData.email,
      name: signUpData.name,
    });
  } catch (error) {
    console.log(error);
  }
}
