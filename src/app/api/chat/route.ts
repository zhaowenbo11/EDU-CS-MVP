import { NextResponse } from "next/server";

import { buildAssistantReply, type ChatMessage } from "@/lib/chat";

type ChatRequest = {
  messages?: ChatMessage[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;
    const messages = Array.isArray(body.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { error: "messages is required" },
        { status: 400 },
      );
    }

    const reply = await buildAssistantReply(messages);

    return NextResponse.json(reply);
  } catch (error) {
    console.error("chat route error", error);

    return NextResponse.json(
      {
        error: "服务暂时不可用，请稍后重试。",
      },
      { status: 500 },
    );
  }
}
