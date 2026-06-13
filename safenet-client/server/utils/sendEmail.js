const nodemailer = require("nodemailer");
require("dotenv").config();

const sendEmergencyEmail = async (toEmails, locationData) => {
  try {

    if (!toEmails || toEmails.length === 0) {
      console.log("No emergency contacts found to send email.");
      return;
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("EMAIL_USER or EMAIL_PASS missing in .env");
      return;
    }

    console.log("Preparing to send email...");
    console.log("Sending to:", toEmails);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `"SafeNet Emergency" <${process.env.EMAIL_USER}>`,
      to: toEmails.join(","),
      subject: "🚨 EMERGENCY ALERT - SafeNet",
      html: `
        <h2 style="color:red;">🚨 Emergency Alert Triggered</h2>
        <p><strong>Location:</strong> ${locationData.place}</p>
        <p><strong>Latitude:</strong> ${locationData.latitude}</p>
        <p><strong>Longitude:</strong> ${locationData.longitude}</p>
        <br/>
        <a 
          href="https://www.google.com/maps?q=${locationData.latitude},${locationData.longitude}"
          style="background:red;color:white;padding:10px 15px;text-decoration:none;border-radius:5px;"
        >
          View Live Location
        </a>
      `
    };

    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Emergency Email Sent Successfully");
    console.log("Message ID:", info.messageId);

  } catch (err) {
    console.error("❌ Email Error:", err.message);
  }
};

module.exports = sendEmergencyEmail;