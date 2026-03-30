import { NextResponse } from "next/server";

import { updateLead } from "@/lib/data";
import type { LeadStatus } from "@/lib/types";

const allowedStatuses: LeadStatus[] = [
  "新线索",
  "待回访",
  "已联系",
  "已预约试听",
  "已成交",
  "无效线索",
];

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as {
      owner?: string | null;
      status?: string;
      note?: string | null;
      course?: string | null;
    };

    if (!id) {
      return NextResponse.json({ error: "lead id is required" }, { status: 400 });
    }

    if (body.status && !allowedStatuses.includes(body.status as LeadStatus)) {
      return NextResponse.json({ error: "invalid status" }, { status: 400 });
    }

    const result = await updateLead(id, {
      owner: body.owner?.trim() || null,
      note: body.note?.trim() || null,
      course: body.course?.trim() || null,
      status: body.status as LeadStatus | undefined,
    });

    if (!result.persisted || !result.lead) {
      return NextResponse.json(
        { error: "更新失败，请检查 Supabase 配置或表权限。" },
        { status: 500 },
      );
    }

    return NextResponse.json({ lead: result.lead });
  } catch (error) {
    console.error("update lead route error", error);
    return NextResponse.json({ error: "服务暂时不可用，请稍后重试。" }, { status: 500 });
  }
}
