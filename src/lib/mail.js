// import nodemailer from "nodemailer";

// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: process.env.EMAIL_USER,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// export async function sendContactMail({ name, email, message }) {
//   await transporter.sendMail({
//     from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
//     to: process.env.CONTACT_TO,
//     subject: `New Portfolio Message from ${name}`,
//     replyTo: email,
//     html: `
//       <h2>New Portfolio Contact</h2>

//       <p><strong>Name:</strong> ${name}</p>

//       <p><strong>Email:</strong> ${email}</p>

//       <p><strong>Message:</strong></p>

//       <p>${message.replace(/\n/g, "<br/>")}</p>
//     `,
//   });
// }

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactMail({ name, email, message }) {
  await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_TO,
    replyTo: email,
    subject: `Portfolio Contact - ${name}`,
    html: `
      <h2>New Portfolio Contact</h2>

      <p><b>Name:</b> ${name}</p>

      <p><b>Email:</b> ${email}</p>

      <p>${message}</p>
    `,
  });
}