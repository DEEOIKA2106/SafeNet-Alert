const mongoose = require("mongoose");

const SOSSchema = new mongoose.Schema({
  userId: String,
  latitude: Number,
  longitude: Number,
  place: String,
  status: { type: String, default: "ACTIVE" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("SOS", SOSSchema);