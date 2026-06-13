import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import {
  FaExclamationTriangle,
  FaPhoneAlt,
  FaUserShield,
  FaInfoCircle
} from "react-icons/fa";

export default function Home() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("username");

    if (!user) {
      navigate("/login");
    } else {
      setUsername(user);
    }
  }, [navigate]);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("connect", () => {
      console.log("Connected to server:", socket.id);
    });

    socket.on("newSOS", () => {
      new Audio("/alarm.mp3").play();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "60px",
        fontFamily: "Poppins, sans-serif",
        color: "white"
      }}
    >
      {/* HEADER */}
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "700",
          letterSpacing: "1px"
        }}
      >
        Welcome to SafeNet
      </h1>

      <p
        style={{
          opacity: "0.9",
          marginBottom: "40px",
          fontSize: "18px"
        }}
      >
        Hello {username} • Your Personal Safety Network
      </p>

      {/* MAIN BUTTONS */}
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginBottom: "50px"
        }}
      >
        <button
          onClick={() => navigate("/sos")}
          style={{
            padding: "15px 30px",
            background: "#ff4b2b",
            color: "white",
            border: "none",
            borderRadius: "30px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            transition: "0.3s"
          }}
        >
          <FaExclamationTriangle />
          Emergency SOS
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            padding: "15px 30px",
            background: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "30px",
            fontSize: "16px",
            fontWeight: "600",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            transition: "0.3s"
          }}
        >
          <FaUserShield />
          Help Center Dashboard
        </button>

        <Link to="/contacts" style={{ textDecoration: "none" }}>
          <button
            style={{
              padding: "15px 30px",
              background: "#f59e0b",
              color: "white",
              border: "none",
              borderRadius: "30px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.25)"
            }}
          >
            <FaPhoneAlt />
            Emergency Contacts
          </button>
        </Link>
      </div>

      {/* STATUS CARDS */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          marginBottom: "50px"
        }}
      >
        <div
  onClick={() => navigate("/dashboard")}
  style={{
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.2)",
    padding: "25px",
    width: "220px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 8px 30px rgba(0,0,0,0.25)"
  }}
>
  <FaInfoCircle size={35} />
  <h3>System Status</h3>
  <p>Online</p>
</div>

        <div
  onClick={() => navigate("/sos")}
  style={{
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.2)",
    padding: "25px",
    width: "220px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 8px 30px rgba(0,0,0,0.25)"
  }}
>
  <FaUserShield size={35} />
  <h3>Protection</h3>
  <p>Active</p>
</div>

        <div
  onClick={() => navigate("/contacts")}
  style={{
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.2)",
    padding: "25px",
    width: "220px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 8px 30px rgba(0,0,0,0.25)"
  }}
>
  <FaPhoneAlt size={35} />
  <h3>Contacts</h3>
  <p>Configured</p>
</div>
      </div>

      {/* SAFETY TIPS */}
      <div
        style={{
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.25)",
          padding: "30px",
          width: "520px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
        }}
      >
        <h2>Safety Tips</h2>

        <ul style={{ textAlign: "left", lineHeight: "30px", fontSize: "16px" }}>
          <li>Share your live location while travelling alone</li>
          <li>Keep emergency contacts updated</li>
          <li>Use SOS immediately if you feel unsafe</li>
          <li>Stay in well-lit public places at night</li>
        </ul>
      </div>

      {/* FLOATING SOS BUTTON */}
      <button
        onClick={() => navigate("/sos")}
        style={{
          position: "fixed",
          bottom: "35px",
          right: "35px",
          background: "linear-gradient(135deg,#ff416c,#ff4b2b)",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "75px",
          height: "75px",
          fontSize: "30px",
          cursor: "pointer",
          boxShadow: "0 10px 25px rgba(0,0,0,0.35)"
        }}
      >
        !
      </button>
    </div>
  );
}