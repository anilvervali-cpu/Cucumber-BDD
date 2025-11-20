// server.js (updated — resilient to SMTP failures)
const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
// serve static files in the same folder (index.html, verify.html)
app.use(express.static(__dirname));

// Configure transporter for MailHog (localhost:1025)
const transporter = nodemailer.createTransport({
  host: "localhost",
  port: 1025,
  secure: false, // MailHog is not secure
  tls: {
    rejectUnauthorized: false
  },
  connectionTimeout: 5000
});

// Optional: verify transporter and log result (does not throw)
transporter.verify()
  .then(() => console.log("SMTP Server reachable at localhost:1025"))
  .catch((err) => {
    console.warn("Warning: SMTP not reachable at localhost:1025 — emails will fail until MailHog is started.");
    // show small debug info but do not exit
    console.warn(err && err.message ? err.message : err);
  });

app.get("/send-email", async (req, res) => {
  const mailOptions = {
    from: "test@demo.com",
    to: "user@test.com",
    subject: "Verify Your Email",
    // HTML body contains link to your verify page (port 4000)
    html: `<p>Click to verify:</p><a href="http://localhost:4000/verify.html">Verify Now</a>`
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent (info):", info && info.response ? info.response : info);
    res.send("Email Sent! Check MailHog UI at http://localhost:8025");
  } catch (err) {
    // Handle SMTP failure gracefully — don't crash the server
    console.error("Failed to send email:", err && err.message ? err.message : err);
    res.status(502).send("Email send failed (SMTP unavailable). Start MailHog and try again.");
  }
});

// Default catch-all route (optional) to help debugging
app.get("*", (req, res, next) => {
  // If a static file exists it will be served by express.static; this is fallback
  next();
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));
