// app/_lib/rabbitmq.ts
import amqp from "amqplib";

let channel: amqp.Channel;

async function connect() {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();
}

export async function sendMessage(queue: string, message: object) {
  if (!channel) {
    await connect();
  }
  channel.assertQueue(queue, { durable: true });
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
}

export async function consumeQueue(
  queue: string,
  callback: (msg: string) => void,
) {
  if (!channel) {
    await connect();
  }
  channel.assertQueue(queue, { durable: true });
  channel.consume(queue, (msg) => {
    if (msg !== null) {
      callback(msg.content.toString());
      channel.ack(msg);
    }
  });
}
