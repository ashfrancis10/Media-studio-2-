import { createServerFn } from "@tanstack/react-start";
import { EDIT_PASSWORD } from "@/lib/edit-gate";

const STUDIO_EMAIL = "samantha.jane.paine@gmail.com";

export type Enquiry = {
  id: number;
  name: string;
  business: string;
  kind: string;
  message: string;
  createdAt: string;
};

function clip(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function ensureTable() {
  const { getSql } = await import("@/lib/db");
  const sql = await getSql();
  await sql`
    create table if not exists enquiries (
      id bigserial primary key,
      name text not null,
      business text not null,
      kind text not null,
      message text not null,
      created_at timestamptz not null default now()
    )
  `;
  return sql;
}

async function emailStudio(details: { name: string; business: string; kind: string; message: string }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(STUDIO_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://media-studio-3.ashfrancis10.workers.dev",
        Referer: "https://media-studio-3.ashfrancis10.workers.dev/enquire",
      },
      body: JSON.stringify({
        name: details.name,
        email: STUDIO_EMAIL,
        business: details.business,
        need: details.kind,
        message: details.message,
        _subject: `Enquiry from ${details.name} - ${details.business}`,
        _template: "table",
        _captcha: "false",
      }),
      signal: controller.signal,
    });
    const payload = (await response.json().catch(() => null)) as { success?: boolean | string } | null;
    return response.ok && (payload?.success === true || payload?.success === "true");
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export const sendEnquiry = createServerFn({ method: "POST" })
  .validator((input: { name: string; business: string; kind: string; message: string }) => {
    const name = clip(input?.name, 200);
    const business = clip(input?.business, 200);
    const kind = clip(input?.kind, 80);
    const message = clip(input?.message, 4000);
    if (!name || !business || !kind || !message) throw new Error("Missing details");
    return { name, business, kind, message };
  })
  .handler(async ({ data }) => {
    try {
      const sql = await ensureTable();
      await sql`
        insert into enquiries (name, business, kind, message)
        values (${data.name}, ${data.business}, ${data.kind}, ${data.message})
      `;
    } catch {
      // The note can still be emailed if the database is unavailable.
    }
    void emailStudio(data);
    return { ok: true as const };
  });

export const listEnquiries = createServerFn({ method: "POST" })
  .validator((input: { password: string }) => {
    if (!input || typeof input.password !== "string") throw new Error("Invalid request");
    return input;
  })
  .handler(async ({ data }) => {
    if (data.password !== EDIT_PASSWORD) throw new Error("Wrong password");
    const sql = await ensureTable();
    const rows = await sql<{
      id: number | string;
      name: string;
      business: string;
      kind: string;
      message: string;
      created_at: string | Date;
    }>`
      select id, name, business, kind, message, created_at
      from enquiries
      order by created_at desc
      limit 20
    `;
    return rows.map((row) => ({
      id: Number(row.id),
      name: row.name,
      business: row.business,
      kind: row.kind,
      message: row.message,
      createdAt: row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at),
    })) satisfies Enquiry[];
  });
