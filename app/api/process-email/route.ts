import { connect } from "amqplib";
import nodemailer from "nodemailer";

export async function GET() {
  console.log("Processando mensagens...");

  try {
    const rabbitmqUrl = process.env.RABBITMQ_URL;
    if (!rabbitmqUrl) {
      throw new Error("RABBITMQ_URL is not defined");
    }
    const connection = await connect(rabbitmqUrl);
    const channel = await connection.createChannel();
    const queue = "email-queue";

    await channel.assertQueue(queue);

    const messages = [];
    for (let i = 0; i < 10; i++) {
      // Consome até 10 mensagens de cada vez
      const msg = await channel.get(queue, { noAck: false });
      if (!msg) break;
      messages.push(msg);
    }

    if (messages.length === 0) {
      console.log("Nenhuma mensagem para processar.");
      return new Response(
        JSON.stringify({ message: "Nenhuma mensagem para processar." }),
        { status: 200 },
      );
    }

    for (const msg of messages) {
      console.log(msg);
      console.log("Mensagem recebida:", msg.content.toString());
      const { to, subject, body } = JSON.parse(msg.content.toString());
      console.log("Processando e-mail para:", to);

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER, // generated ethereal user
          pass: process.env.EMAIL_PASS, // generated ethereal password
        },
        debug: true, // Ativa logs detalhados
        logger: true, // Mostra os logs no console
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        text: body,
      });
      console.log("E-mail enviado para:", to);
      channel.ack(msg); // Confirma que a mensagem foi processada
    }

    await channel.close();
    await connection.close();

    return new Response(
      JSON.stringify({ message: `${messages.length} mensagens processadas.` }),
      { status: 200 },
    );
  } catch (error) {
    if (error instanceof Error) {
      console.error("Erro ao processar mensagens:", error);
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
      });
    } else {
      console.error("Erro ao processar mensagens:", error);
      return new Response(JSON.stringify({ error: "Unknown error" }), {
        status: 500,
      });
    }
  }
}
