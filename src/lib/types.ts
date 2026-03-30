export type Course = {
  id?: string;
  name: string;
  audience: string;
  summary: string;
  schedule: string;
  price: string;
  active?: boolean;
  displayOrder?: number;
};

export type FaqEntry = {
  id?: string;
  question: string;
  answer: string;
  keywords: string[];
  active?: boolean;
  displayOrder?: number;
};

export type FaqUpsert = {
  question: string;
  answer: string;
  keywords: string[];
  active: boolean;
  displayOrder: number;
};

export type LeadStatus =
  | "新线索"
  | "待回访"
  | "已联系"
  | "已预约试听"
  | "已成交"
  | "无效线索";

export type Lead = {
  id?: string;
  name: string;
  phone: string;
  grade?: string | null;
  subject?: string | null;
  course?: string | null;
  channel: string;
  owner?: string | null;
  status: LeadStatus;
  note?: string | null;
  createdAt?: string;
};

export type LeadUpdate = {
  owner?: string | null;
  status?: LeadStatus;
  note?: string | null;
  course?: string | null;
};

export type StageMetric = {
  label: string;
  value: string;
  description: string;
};

export type ChecklistItem = {
  title: string;
  owner: string;
  description: string;
};
