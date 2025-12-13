import nodemailer from "nodemailer";

export const emailTransporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kadachhabhavesh7@gmail.com",
    pass: "hvlpvvavzmzqzzxx"  
  }
});

export async function sendEmail(to: string, subject: string, html: string) {  
  await emailTransporter.sendMail({
    from: `kadachhabhavesh7@gmail.com`,
    to,
    subject,
    html
  });
}
