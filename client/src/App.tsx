import { useState } from "react";
import { Routes, Route } from "react-router";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [token, setToken] = useState<string>("");

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={setToken} />} />
      <Route path="/signup" element={<Signup onSignUp={setToken} />} />
    </Routes>
  );
}

export default App;
