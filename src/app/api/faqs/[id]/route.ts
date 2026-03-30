import { NextResponse } from "next/server";

import { updateFaqEntry } from "@/lib/data";
import type { FaqUpsert } from "@/lib/types";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function normalizeKeywords(input: unknown) {
  if (!Array.isArray(input)) {
    return [];
  }

  return input
    .map((item) => String(item).trim())
    .filter(Boolean);
}

function validateFaqPayload(payload: Partial<FaqUpsert>) {
  if (!payload.question?.trim()) {
    return "question is required";
  }

  if (!payload.answer?.trim()) {
    return "answer is required";
  }

  return null;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<FaqUpsert>;
    const error = validateFaqPayload(body);

    if (!id) {
      return NextResponse.json({ error: "faq id is required" }, { status: 400 });
    }

    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const result = await updateFaqEntry(id, {
      question: body.question!.trim(),
      answer: body.answer!.trim(),
      keywords: normalizeKeywords(body.keywords),
      active: body.active ?? true,
      displayOrder: Number(body.displayOrder ?? 0),
    });

    if (!result.persisted || !result.faq) {
      return NextResponse.json(
        { error: "更新失败，请检查 Supabase 配置或表权限。" },
        { status: 500 },
      );
    }

    return NextResponse.json({ faq: result.faq });
  } catch (error) {
    console.error("update faq route error", error);
    return NextResponse.json({ error: "服务暂时不可用，请稍后重试。" }, { status: 500 });
  }
}
