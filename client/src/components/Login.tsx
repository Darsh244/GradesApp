import type { Dispatch, SetStateAction } from "react";
import { Link } from "react-router";
import { useState } from "react";

function Login({ onLogin }: { onLogin: Dispatch<SetStateAction<string>> }) {
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleLogin = async (formData: FormData) => {
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        if (response.status === 401) {
          setErrorMsg("Incorrect email or password.");
        } else if (response.status === 400) {
          setErrorMsg("Please check your email and password.");
        } else {
          setErrorMsg("Something went wrong. Please try again.");
        }
        return;
      }

      const result = await response.json();
      onLogin(result.token);
    } catch (error) {
      setErrorMsg("Couldn't connect. Please try again.");
    }
  };
  return (
    <>
      <div>
        <h3>Login</h3>
      </div>
      {errorMsg && <p>{errorMsg}</p>}
      <form action={handleLogin} onChange={() => setErrorMsg("")}>
        <input type="email" name="email" required />
        <input
          type="password"
          name="password"
          required
          minLength={8}
          maxLength={72}
        />
        <input type="submit" value="Login" />
      </form>
      <div>
        <Link to="/signup">Don't have an account? Sign up</Link>
      </div>
    </>
  );
}

export default Login;
