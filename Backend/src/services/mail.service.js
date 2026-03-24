import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // load .env variables

// 1️⃣ Create transporter with App Password (no OAuth2)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GOOGLE_USER,          // your Gmail
    pass: process.env.GMAIL_APP_PASSWORD ,
       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
        clientId: process.env.GOOGLE_CLIENT_ID,   // 16-character App Password
  }
});

// 2️⃣ Verify transporter
transporter.verify()
  .then(() => console.log("✅ Email transporter is ready to send emails"))
  .catch((err) => console.error("❌ Email transporter verification failed:", err));

// 3️⃣ Send email function
export async function sendEmail({ to, subject, html, text }) {
  try {
    const mailOptions = {
      from: process.env.GOOGLE_USER,
      to,
      subject,
      html,
      text
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("📧 Email sent:", info.response);
  } catch (err) {
    console.error("❌ Error sending email:", err);
  }
}
