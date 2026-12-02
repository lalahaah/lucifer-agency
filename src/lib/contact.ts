import { CONTACT_FORM, EXPERTISE_CARDS } from "@/lib/constants";

/**
 * Contact form schema + validation, shared by the client (instant feedback)
 * and the API route (the source of truth — never trust the client).
 */

export const SERVICE_OPTIONS: readonly string[] = [
  ...EXPERTISE_CARDS.map((card) => card.title),
  CONTACT_FORM.otherService,
];
export const BUDGET_OPTIONS: readonly string[] = CONTACT_FORM.budgets;

export type ContactField =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "service"
  | "budget"
  | "message"
  | "consent";

export type ContactData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResult =
  | { ok: true; data: ContactData }
  | { ok: false; errors: ContactErrors };

export const LIMITS = { name: 50, company: 80, email: 120, message: 2000, messageMin: 10 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[0-9+\-()\s]{7,20}$/;

// Control characters (incl. newlines) are stripped from single-line fields so they
// can never inject extra email headers/lines into the subject.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001f\u007f]/g;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const oneLine = (v: unknown) => str(v).replace(CONTROL, " ").replace(/\s+/g, " ").trim();
const multiLine = (v: unknown) =>
  // eslint-disable-next-line no-control-regex
  str(v).replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();

export function validateContact(input: unknown): ContactResult {
  const raw = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;

  const data: ContactData = {
    name: oneLine(raw.name),
    company: oneLine(raw.company),
    email: oneLine(raw.email),
    phone: oneLine(raw.phone),
    service: oneLine(raw.service) || SERVICE_OPTIONS[0],
    budget: oneLine(raw.budget) || BUDGET_OPTIONS[0],
    message: multiLine(raw.message),
  };

  const errors: ContactErrors = {};

  if (!data.name) errors.name = "이름을 입력해 주세요.";
  else if (data.name.length > LIMITS.name) errors.name = `이름은 ${LIMITS.name}자 이내로 입력해 주세요.`;

  if (data.company.length > LIMITS.company) errors.company = `${LIMITS.company}자 이내로 입력해 주세요.`;

  if (!data.email) errors.email = "이메일을 입력해 주세요.";
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email))
    errors.email = "올바른 이메일 형식이 아닙니다.";

  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = "숫자, +, -, 괄호만 입력해 주세요.";

  if (!SERVICE_OPTIONS.includes(data.service)) errors.service = "문의 분야를 선택해 주세요.";
  if (!BUDGET_OPTIONS.includes(data.budget)) errors.budget = "예산 범위를 선택해 주세요.";

  if (data.message.length < LIMITS.messageMin)
    errors.message = `문의 내용을 ${LIMITS.messageMin}자 이상 입력해 주세요.`;
  else if (data.message.length > LIMITS.message)
    errors.message = `문의 내용은 ${LIMITS.message}자 이내로 입력해 주세요.`;

  if (raw.consent !== true) errors.consent = "개인정보 수집·이용에 동의해 주세요.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
