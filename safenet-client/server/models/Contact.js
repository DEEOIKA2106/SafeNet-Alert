const mongoose = require("mongoose");

const ContactSchema = new mongoose.Schema({
  userId: String,
  name: String,
  phone: String,
  email: String   // ✅ MUST BE HERE
});

module.exports = mongoose.model("Contact", ContactSchema);