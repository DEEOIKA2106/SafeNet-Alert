import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AdminLogin() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (user === "admin" && pass === "1234") {
      localStorage.setItem("isAdmin", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid Admin Credentials");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #2b7cff, #00c6ff)"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "14px",
          width: "340px",
          textAlign: "center",
          boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
        }}
      >
        {/* TITLE */}
        <h2 style={{ marginBottom: "5px" }}>Admin Panel</h2>
        <p style={{ color: "gray", fontSize: "14px" }}>
          SafeNet Control Access
        </p>

        {/* USER INPUT */}
        <input
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        {/* PASS INPUT */}
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />

        {/* ERROR */}
        {error && (
          <p style={{ color: "red", fontSize: "13px", marginTop: "10px" }}>
            {error}
          </p>
        )}

        {/* LOGIN BUTTON */}
        <button
          onClick={login}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#2b7cff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.3s"
          }}
          onMouseOver={(e) => (e.target.style.background = "#1a5edb")}
          onMouseOut={(e) => (e.target.style.background = "#2b7cff")}
        >
          Login as Admin
        </button>
      </div>
    </div>
  );
}