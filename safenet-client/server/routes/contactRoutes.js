const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ✅ GET ALL CONTACTS
router.get("/all/:userId", async (req, res) => {
  try {
    const contacts = await Contact.find({ userId: req.params.userId });
    res.json(contacts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching contacts" });
  }
});

// ✅ ADD CONTACT
router.post("/add", async (req, res) => {
  try {
    const { userId, name, phone, email } = req.body;

    const newContact = new Contact({
      userId,
      name,
      phone,
      email
    });

    await newContact.save();

    res.json({ message: "Contact saved ✅" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving contact ❌" });
  }
});

// ✅ DELETE CONTACT (FINAL FIX)
router.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;

    console.log("Deleting ID:", id); // 🔍 Debug

    const deleted = await Contact.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Contact not found ❌"
      });
    }

    res.json({
      message: "Deleted successfully ✅"
    });

  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({
      message: "Delete failed ❌"
    });
  }
});

module.exports = router;