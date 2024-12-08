import nodemailer from "nodemailer";
import { consumeQueue } from "@/app/_lib/rabbitmq";

async function sendEmail({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) {
  // Configure o transporte do Nodemailer
  const transporter = nodemailer.createTransport({
    service: "gmail", // Ou use outro provedor
    auth: {
      user: process.env.EMAIL_USER, // Configurar no .env
      pass: process.env.EMAIL_PASS, // Configurar no .env
    },
  });

  // Envie o e-mail
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject,
    text: body,
  });

  console.log(`E-mail enviado para ${to}`);
}

(async () => {
  console.log("Iniciando consumidor de e-mails...");
  await consumeQueue("email-queue", async (msg: string) => {
    try {
      const message = JSON.parse(msg);
      await sendEmail(message);
    } catch (error) {
      console.error("Erro ao enviar e-mail:", error);
    }
  });
})();
