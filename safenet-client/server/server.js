const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

// Routes
const authRoutes = require("./routes/authRoutes");
const sosRoutes = require("./routes/sosRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

// ✅ Enable CORS (frontend + mobile)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));

// ✅ Parse JSON
app.use(express.json());

/* ---------------- DATABASE ---------------- */

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
    process.exit(1); // stop server if DB fails
  });

/* ---------------- ROUTES ---------------- */

app.use("/auth", authRoutes);
app.use("/sos", sosRoutes);
app.use("/contact", contactRoutes);

/* ---------------- HEALTH CHECK ---------------- */

app.get("/", (req, res) => {
  res.send("🚀 SafeNet Backend Running");
});

/* ---------------- SOCKET.IO ---------------- */

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Make socket accessible in routes if needed
app.set("io", io);

io.on("connection", (socket) => {
  console.log("🔌 Client Connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("❌ Client Disconnected:", socket.id);
  });
});

/* ---------------- GLOBAL ERROR HANDLER ---------------- */

app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack);
  res.status(500).json({
    message: "Internal Server Error ❌"
  });
});

/* ---------------- START SERVER ---------------- */

const PORT = process.env.PORT || 5000;

// ✅ Listen on all devices (important for mobile + local)
server.listen(PORT, "0.0.0.0", () => {
  console.log(`🌐 Server running at http://localhost:${PORT}`);
});