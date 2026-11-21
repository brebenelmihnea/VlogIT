import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Placeholder components until you build each page
const Vlogs = () => <div className="container"><h1>IT Vlogs & Leaderboard</h1></div>;
const Login = () => <div className="container"><h1>Login</h1></div>;
const Register = () => <div className="container"><h1>Register</h1></div>;
const Profile = () => <div className="container"><h1>Profile</h1></div>;

export default function App() {
  // Temporary auth state (later replace with AuthContext + JWT/localStorage)
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("token");
  };

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vlogs" element={<Vlogs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}