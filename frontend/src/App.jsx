import { Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./App.css";

function App() {
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <div>
      {/* 🌌 Background Meteors */}
      <div
        className="meteor"
        style={{ top: "10%", left: "80%", animationDuration: "3s" }}
      />
      <div
        className="meteor"
        style={{ top: "30%", left: "60%", animationDuration: "5s" }}
      />
      <div
        className="meteor"
        style={{ top: "50%", left: "90%", animationDuration: "4s" }}
      />
      <div
        className="meteor"
        style={{ top: "70%", left: "70%", animationDuration: "6s" }}
      />

      <Navbar />

      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Signup />} />

        {/* Protected Route */}
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
        />
      </Routes>
    </div>
  );
}

export default App;
