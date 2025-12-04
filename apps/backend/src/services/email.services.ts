import nodemailer from "nodemailer";

export async function sendRfpEmailToVendor(email: string, title: string) {
  if (!email) throw new Error("Missing vendor email");

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  const mail = {
    from: `"A-RFP System" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `You are invited: ${title}`,
    html: `
      <h2>New RFP Assigned</h2>
      <p>You have been invited to submit a proposal for:</p>
      <b>${title}</b>
      <p>Please log in to the vendor portal to respond.</p>
    `
  };

  await transporter.sendMail(mail);

  return { success: true };
}
