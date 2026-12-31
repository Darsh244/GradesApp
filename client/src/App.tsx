import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
function App() {
  const [token, setToken] = useState<string>("");
  const [page, setPage] = useState<string>(
    () => localStorage.getItem("page") ?? "login",
  );

  return (
    <>
      {page === "login" ? (
        <Login onLogin={setToken} onPageSwitch={setPage} />
      ) : (
        <Signup onSignUp={setToken} onPageSwitch={setPage} />
      )}
    </>
  );
}

export default App;
