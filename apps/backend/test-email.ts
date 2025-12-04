import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const info = await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.SMTP_USER,
    subject: "SMTP Test OK",
    text: "Your backend SMTP settings are working!"
  });

  console.log("Sent:", info.messageId);
}

main();
