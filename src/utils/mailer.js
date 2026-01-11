const nodemailer = require("nodemailer");

console.log(process.env.SMTP_USER , process.env.SMTP_PASS)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: "smtp.gmail.com", // e.g. smtp.gmail.com, smtp.mailtrap.io, etc.
  port: 465,
  secure: true, // true for port 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendMail(to, subject, message) {
  try {
    await transporter.sendMail({
      from: `"Learn" <${process.env.SMTP_USER}>`,
      to,
      subject: subject,
      html: message,
    });
  } catch (error) {
    console.log("Error in sending mail", error);
  }
}

module.exports = sendMail;
