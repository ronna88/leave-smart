import { sendMessage } from "@/app/_lib/rabbitmq";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { to, subject, body } = await req.json();

  if (!to || !subject || !body) {
    return NextResponse.json(
      { error: "Campos to, subject e body são obrigatórios." },
      { status: 400 },
    );
  }

  try {
    await sendMessage("email-queue", { to, subject, body });
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error(error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 },
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json(
    { message: "Method OPTIONS not allowed" },
    { status: 405 },
  );
}
