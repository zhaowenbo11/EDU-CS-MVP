import {
  courseCatalog,
  demoLeads,
  faqEntries,
  handoffTriggers,
  launchChecklist,
  stageMetrics,
} from "@/lib/knowledge";
import { getSupabaseAdminClient, hasSupabaseServerEnv } from "@/lib/supabase";
import type {
  ChecklistItem,
  Course,
  FaqEntry,
  FaqUpsert,
  Lead,
  LeadStatus,
  LeadUpdate,
  StageMetric,
} from "@/lib/types";

const leadSelectFields =
  "id, name, phone, grade, subject, course, channel, owner, status, note, created_at";

function mapLead(item: {
  id: string;
  name: string;
  phone: string;
  grade: string | null;
  subject: string | null;
  course: string | null;
  channel: string;
  owner: string | null;
  status: string;
  note: string | null;
  created_at: string;
}): Lead {
  return {
    id: item.id,
    name: item.name,
    phone: item.phone,
    grade: item.grade,
    subject: item.subject,
    course: item.course,
    channel: item.channel,
    owner: item.owner,
    status: item.status as LeadStatus,
    note: item.note,
    createdAt: item.created_at,
  };
}

export async function getCourses(): Promise<Course[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return courseCatalog;
  }

  const { data, error } = await supabase
    .from("courses")
    .select("id, name, audience, summary, schedule, price, active, display_order")
    .eq("active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("getCourses error", error);
    return courseCatalog;
  }

  return data.map((item) => ({
    id: item.id,
    name: item.name,
    audience: item.audience,
    summary: item.summary,
    schedule: item.schedule,
    price: item.price,
    active: item.active,
    displayOrder: item.display_order,
  }));
}

export async function getFaqEntries(): Promise<FaqEntry[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return faqEntries;
  }

  const { data, error } = await supabase
    .from("faq_entries")
    .select("id, question, answer, keywords, active, display_order")
    .eq("active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("getFaqEntries error", error);
    return faqEntries;
  }

  return data.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    keywords: item.keywords ?? [],
    active: item.active,
    displayOrder: item.display_order,
  }));
}

export async function getAllFaqEntries(): Promise<FaqEntry[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return faqEntries;
  }

  const { data, error } = await supabase
    .from("faq_entries")
    .select("id, question, answer, keywords, active, display_order")
    .order("display_order", { ascending: true });

  if (error) {
    console.error("getAllFaqEntries error", error);
    return faqEntries;
  }

  return data.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    keywords: item.keywords ?? [],
    active: item.active,
    displayOrder: item.display_order,
  }));
}

export async function getRecentLeads(limit = 6): Promise<Lead[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return demoLeads.slice(0, limit);
  }

  const { data, error } = await supabase
    .from("leads")
    .select(leadSelectFields)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("getRecentLeads error", error);
    return demoLeads.slice(0, limit);
  }

  return data.map(mapLead);
}

export async function getAllLeads(): Promise<Lead[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return demoLeads;
  }

  const { data, error } = await supabase
    .from("leads")
    .select(leadSelectFields)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("getAllLeads error", error);
    return demoLeads;
  }

  return data.map(mapLead);
}

export async function createLead(lead: Omit<Lead, "id" | "createdAt">) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { persisted: false };
  }

  const { error } = await supabase.from("leads").insert({
    name: lead.name,
    phone: lead.phone,
    grade: lead.grade,
    subject: lead.subject,
    course: lead.course,
    channel: lead.channel,
    owner: lead.owner,
    status: lead.status,
    note: lead.note,
  });

  if (error) {
    console.error("createLead error", error);
    return { persisted: false };
  }

  return { persisted: true };
}

export async function createFaqEntry(entry: FaqUpsert) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { persisted: false, faq: null };
  }

  const { data, error } = await supabase
    .from("faq_entries")
    .insert({
      question: entry.question,
      answer: entry.answer,
      keywords: entry.keywords,
      active: entry.active,
      display_order: entry.displayOrder,
    })
    .select("id, question, answer, keywords, active, display_order")
    .single();

  if (error) {
    console.error("createFaqEntry error", error);
    return { persisted: false, faq: null };
  }

  return {
    persisted: true,
    faq: {
      id: data.id,
      question: data.question,
      answer: data.answer,
      keywords: data.keywords ?? [],
      active: data.active,
      displayOrder: data.display_order,
    } satisfies FaqEntry,
  };
}

export async function updateFaqEntry(id: string, entry: FaqUpsert) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { persisted: false, faq: null };
  }

  const { data, error } = await supabase
    .from("faq_entries")
    .update({
      question: entry.question,
      answer: entry.answer,
      keywords: entry.keywords,
      active: entry.active,
      display_order: entry.displayOrder,
    })
    .eq("id", id)
    .select("id, question, answer, keywords, active, display_order")
    .single();

  if (error) {
    console.error("updateFaqEntry error", error);
    return { persisted: false, faq: null };
  }

  return {
    persisted: true,
    faq: {
      id: data.id,
      question: data.question,
      answer: data.answer,
      keywords: data.keywords ?? [],
      active: data.active,
      displayOrder: data.display_order,
    } satisfies FaqEntry,
  };
}

export async function updateLead(id: string, update: LeadUpdate) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { persisted: false, lead: null };
  }

  const { data, error } = await supabase
    .from("leads")
    .update({
      owner: update.owner ?? null,
      status: update.status,
      note: update.note ?? null,
      course: update.course ?? null,
    })
    .eq("id", id)
    .select(leadSelectFields)
    .single();

  if (error) {
    console.error("updateLead error", error);
    return { persisted: false, lead: null };
  }

  return { persisted: true, lead: mapLead(data) };
}

export function getStaticStageMetrics(): StageMetric[] {
  return stageMetrics;
}

export function getLaunchChecklist(): ChecklistItem[] {
  return launchChecklist;
}

export function getHandoffTriggers(): string[] {
  return handoffTriggers;
}

export function isSupabaseConfigured() {
  return hasSupabaseServerEnv();
}
