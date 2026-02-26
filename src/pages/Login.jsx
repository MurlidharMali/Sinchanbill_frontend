import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/logo.jpeg";

function Login() {
  const [uname, setUname] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
    if (!uname.trim() && !pass.trim()) {
      setMsg("Invalid Username and Password ❌");
      setIsError(true);
      return;
    }

    if (!uname.trim()) {
      setMsg("Invalid Username ❌");
      setIsError(true);
      return;
    }

    if (!pass.trim()) {
      setMsg("Incorrect Password ❌");
      setIsError(true);
      return;
    }

    try {
      const res = await fetch("https://sinchanbill-backend.vercel.app/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uname: uname.trim(),
          pass: pass.trim()
        })
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("username", uname.trim());
        setMsg("Login Successful ✅");
        setIsError(false);

        setTimeout(() => {
          navigate("/home");
        }, 600);
      } else {
        setMsg(data.message + " ❌");
        setIsError(true);
      }

    } catch (err) {
      console.error("Login Error:", err);
      setMsg("Server Error ❌");
      setIsError(true);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <img src={logo} alt="Logo" className="login-logo" />

        <h3 className="dept-text">
          जलसंपदा विभाग महाराष्ट्र शासन, भारत
        </h3>

        <h2 className="title">Irrigation System Login</h2>

        <div className="input-group">
          <input
            type="text"
            placeholder="Username"
            value={uname}
            onChange={(e) => setUname(e.target.value)}
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") login();
            }}
          />
        </div>

        <button className="login-btn" onClick={login}>
          Login
        </button>

        {msg && (
          <div
            className="login-message"
            style={{ color: isError ? "#d32f2f" : "#2e7d32" }}
          >
            {msg}
          </div>
        )}

      </div>

      {/* Bottom Scrolling Text */}
      <div className="scroll-container">
        <div className="scroll-text">
          🌾 Irrigation Monitoring System - Active Software Consultancy and Research Pvt Ltd. Developed by Girish Arekar 🌾
        </div>
      </div>

    </div>
  );
}

export default Login;