import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);
      localStorage.setItem("name", data.name);

      navigate("/home");

    } catch (err) {
      console.error(err);
      alert("Server Error");
    }
  };

  return (
  <div style={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #ff416c, #ff4b2b)"
  }}>
    <div style={{
      background: "white",
      padding: "40px",
      borderRadius: "12px",
      width: "350px",
      textAlign: "center",
      boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
    }}>
      <h2 style={{ marginBottom: "20px" }}>User Login</h2>

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={handleLogin}
        style={{
          width: "100%",
          padding: "12px",
          background: "#ff416c",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer"
        }}

      >
        Login
      </button>

      
      <p style={{ marginTop: "15px", fontSize: "14px" }}>
  Don't have an account?{" "}
  <Link to="/register" style={{ color: "#ff416c", fontWeight: "bold" }}>
    Register here
  </Link>
</p>
    </div>
  </div>
);
}