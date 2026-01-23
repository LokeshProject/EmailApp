const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Sender Email (Use Gmail App Password)
const SENDER_EMAIL = "testlokeshdas@gmail.com";
const SENDER_APP_PASSWORD = "uhntuyqziuuotpft";



//Braodcast receiver. to read sms
// ✅ Nodemailer Transporter like server in android app to send emails
//confiiration screen to inout and configure email server


// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: SENDER_EMAIL,
//     pass: SENDER_APP_PASSWORD,
//   },
// });
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for 587
  auth: {
    user: SENDER_EMAIL,
    pass: SENDER_APP_PASSWORD,
  },
});
transporter.verify((error, success) => {
  if (error) {
    console.log("❌ SMTP Verify Error:", error);
  } else {
    console.log("✅ SMTP Ready to send emails");
  }
});

// ✅ Health check route (IMPORTANT)
app.get("/", (req, res) => {
  res.status(200).send("✅ Email Server Running");
});

// ✅ Send email API
app.post("/send-email", async (req, res) => {
  try {
    const { to, subject, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({
        success: false,
        error: "Required fields: to, message",
      });
    }

    await transporter.sendMail({
      from: SENDER_EMAIL,
      to: String(to).trim(),
      subject: subject ? String(subject).trim() : "Message from App",
      text: String(message).trim(),
    });

    return res.status(200).json({
      success: true,
      message: "Email sent successfully ✅",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

// app.listen(5000, () => {
//   console.log("✅ Server running on http://localhost:5000");
// });
const PORT = 5050;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});