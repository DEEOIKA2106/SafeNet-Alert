const express = require("express");
const router = express.Router();

const SOS = require("../models/SOS");
const Contact = require("../models/Contact");

/* ================= CREATE SOS ================= */

router.post("/create", async (req, res) => {

  try {

    console.log("🚨 SOS ROUTE HIT");
    console.log("📩 SOS DATA:", req.body);

    const { userId, latitude, longitude, place } = req.body;

    /* Validate required fields */

    if (!userId || !latitude || !longitude) {
      return res.status(400).json({
        error: "Missing required fields"
      });
    }

    /* Save SOS */

    const newSOS = new SOS({
      userId,
      latitude,
      longitude,
      place: place || "Unknown location",
      status: "ACTIVE"
    });

    await newSOS.save();

    console.log("✅ SOS saved in database");

    /* Fetch emergency contacts */

    const contacts = await Contact.find({ userId });

    console.log("📞 Contacts Found:", contacts.length);

    /* Simulate notification */

    contacts.forEach(contact => {

      if (contact.email) {
        console.log(`📧 Simulated Email Sent To: ${contact.email}`);
      }

      if (contact.phone) {
        console.log(`📱 Simulated SMS Sent To: ${contact.phone}`);
      }

    });

    res.json({
      message: "SOS saved. Emergency contacts notified (simulation).",
      sos: newSOS
    });

  } catch (err) {

    console.error("❌ SOS ERROR:", err);

    res.status(500).json({
      error: err.message
    });

  }

});


/* ================= GET USER SOS ================= */

router.get("/user/:userId", async (req, res) => {

  try {

    const sos = await SOS.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(sos);

  } catch (err) {

    console.error("❌ USER SOS FETCH ERROR:", err);

    res.status(500).json({
      error: "Failed to fetch user SOS"
    });

  }

});


/* ================= GET ALL SOS ================= */

router.get("/all", async (req, res) => {

  try {

    const sosList = await SOS.find()
      .sort({ createdAt: -1 });

    res.json(sosList);

  } catch (err) {

    console.error("❌ ALL SOS FETCH ERROR:", err);

    res.status(500).json({
      error: "Fetch failed"
    });

  }

});


/* ================= RESOLVE SOS ================= */

router.put("/resolve/:id", async (req, res) => {

  try {

    const updated = await SOS.findByIdAndUpdate(
      req.params.id,
      { status: "RESOLVED" },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "SOS Not Found"
      });
    }

    res.json({
      message: "SOS Resolved",
      data: updated
    });

  } catch (err) {

    console.error("❌ RESOLVE ERROR:", err);

    res.status(500).json({
      error: "Update failed"
    });

  }

});


/* ================= UPDATE LOCATION ================= */

router.put("/update-location/:id", async (req, res) => {

  try {

    const { latitude, longitude, place } = req.body;

    const updated = await SOS.findByIdAndUpdate(
      req.params.id,
      {
        latitude,
        longitude,
        place: place || "Unknown location"
      },
      { new: true }
    );

    res.json(updated);

  } catch (err) {

    console.error("❌ LOCATION UPDATE ERROR:", err);

    res.status(500).json({
      error: "Location update failed"
    });

  }

});


module.exports = router;