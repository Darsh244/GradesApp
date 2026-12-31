import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";

function Signup({
  onSignUp,
  onPageSwitch,
}: {
  onSignUp: Dispatch<SetStateAction<string>>;
  onPageSwitch: (page: "login" | "signup") => void;
}) {
  const [errorMsg, setErrorMsg] = useState("");
  const handleSignup = async (formData: FormData) => {
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        if (response.status === 409) {
          setErrorMsg("An account with this email already exists.");
        } else if (response.status === 400) {
          setErrorMsg("Please check your email and password.");
        } else {
          setErrorMsg("Something went wrong. Please try again.");
        }
        return;
      }

      const result = await response.json();
      onSignUp(result.token);
    } catch (error) {
      setErrorMsg("Couldn't connect. Please try again.");
    }
  };
  return (
    <>
      <div>
        <h3>Signup</h3>
      </div>
      {errorMsg && <p>{errorMsg}</p>}
      <form action={handleSignup} onChange={() => setErrorMsg("")}>
        <input type="email" name="email" required />
        <input
          type="password"
          name="password"
          required
          minLength={8}
          maxLength={72}
        />
        <small>8 to 72 characters</small>
        <input type="submit" value="Signup" />
      </form>
      <div>
        <button
          type="button"
          onClick={() => {
            onPageSwitch("login");
            localStorage.setItem("page", "login");
          }}
        >
          Already have an account? Log in
        </button>
      </div>
    </>
  );
}

export default Signup;
