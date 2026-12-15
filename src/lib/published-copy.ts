import { createServerFn } from "@tanstack/react-start";
import { defaultCopy, type SiteCopy } from "@/lib/copy";
import { EDIT_PASSWORD } from "@/lib/edit-gate";

function text(value: unknown, fallback: string) {
  return typeof value === "string" ? value.slice(0, 8000) : fallback;
}

export function normalizeCopy(input: unknown): SiteCopy {
  const saved = (input && typeof input === "object" ? input : {}) as Partial<SiteCopy>;
  return {
    heroLine1: text(saved.heroLine1, defaultCopy.heroLine1),
    heroLine2: text(saved.heroLine2, defaultCopy.heroLine2),
    introTitle: text(saved.introTitle, defaultCopy.introTitle),
    introBody: text(saved.introBody, defaultCopy.introBody),
    servicesNote: text(saved.servicesNote, defaultCopy.servicesNote),
    projectsNote: text(saved.projectsNote, defaultCopy.projectsNote),
    filmsNote: text(saved.filmsNote, defaultCopy.filmsNote),
    closeKicker: text(saved.closeKicker, defaultCopy.closeKicker),
    closeLine: text(saved.closeLine, defaultCopy.closeLine),
    films: defaultCopy.films.map((item, index) => {
      const savedItem = saved.films?.find((film) => film.id === item.id) ?? saved.films?.[index];
      return {
        id: item.id,
        title: text(savedItem?.title, item.title),
        kicker: text(savedItem?.kicker, item.kicker),
        line: text(savedItem?.line, item.line),
        tags: text(savedItem?.tags, item.tags),
      };
    }),
    features: defaultCopy.features.map((item, index) => ({
      n: item.n,
      title: text(saved.features?.[index]?.title, item.title),
      body: text(saved.features?.[index]?.body, item.body),
    })),
    offers: defaultCopy.offers.map((item, index) => ({
      title: text(saved.offers?.[index]?.title, item.title),
      body: text(saved.offers?.[index]?.body, item.body),
    })),
    projects: defaultCopy.projects.map((item, index) => ({
      name: text(saved.projects?.[index]?.name, item.name),
      tags: text(saved.projects?.[index]?.tags, item.tags),
    })),
    stories: cleanStories(saved.stories),
    faqs: cleanFaqs(saved.faqs),
  };
}

function cleanFaqs(faqs: SiteCopy["faqs"] | undefined) {
  const source = Array.isArray(faqs) ? faqs : defaultCopy.faqs;
  return source
    .filter((item) => item && typeof item.q === "string" && item.q.trim() && typeof item.a === "string" && item.a.trim())
    .slice(0, 12)
    .map((item) => ({
      q: item.q.trim().slice(0, 300),
      a: item.a.trim().slice(0, 2000),
    }));
}

function cleanStories(stories: SiteCopy["stories"] | undefined) {
  const placeholders = new Set(["Mara Ellison", "Tom Beddoe", "Helen Crowe"]);
  const source = Array.isArray(stories) ? stories : defaultCopy.stories;
  return source
    .filter((item) => item && typeof item.quote === "string" && item.quote.trim())
    .filter((item) => !placeholders.has(item.name.trim()))
    .slice(0, 30)
    .map((item) => ({
      quote: item.quote.trim().slice(0, 2000),
      name: typeof item.name === "string" ? item.name.trim().slice(0, 120) : "",
      role: typeof item.role === "string" ? item.role.trim().slice(0, 120) : "",
    }));
}

export const fetchPublishedCopy = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const rows = await sql<{ body: unknown }>`select body from site_copy where id = 1`;
    const body = rows[0]?.body;
    if (body == null) return null;
    const parsed = typeof body === "string" ? JSON.parse(body) : body;
    return normalizeCopy(parsed);
  } catch {
    return null;
  }
});

export const publishSiteCopy = createServerFn({ method: "POST" })
  .validator((input: { password: string; copy: SiteCopy }) => {
    if (!input || typeof input.password !== "string" || !input.copy || typeof input.copy !== "object") {
      throw new Error("Invalid copy");
    }
    return input;
  })
  .handler(async ({ data }) => {
    if (data.password !== EDIT_PASSWORD) throw new Error("Wrong password");
    const copy = normalizeCopy(data.copy);
    let stored = false;
    try {
      const { saveCopyFile } = await import("@/lib/save-copy-file.server");
      await saveCopyFile(copy);
      stored = true;
    } catch {
      // The published site cannot write project files. The database still can.
    }
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      await sql`
        create table if not exists site_copy (
          id int primary key,
          body jsonb not null,
          updated_at timestamptz not null default now()
        )
      `;
      const body = JSON.stringify(copy);
      await sql`
        insert into site_copy (id, body, updated_at)
        values (1, ${body}::jsonb, now())
        on conflict (id) do update set body = excluded.body, updated_at = now()
      `;
      stored = true;
    } catch {
      // Preview can publish with the file alone.
    }
    if (!stored) throw new Error("Could not publish");
    return { ok: true as const };
  });

export const clearPublishedCopy = createServerFn({ method: "POST" })
  .validator((input: { password: string }) => {
    if (!input || typeof input.password !== "string") throw new Error("Invalid request");
    return input;
  })
  .handler(async ({ data }) => {
    if (data.password !== EDIT_PASSWORD) throw new Error("Wrong password");
    try {
      const { getSql } = await import("@/lib/db");
      const sql = await getSql();
      await sql`delete from site_copy where id = 1`;
    } catch {
      // The saved file is what the site reads. A database is optional.
    }
    return { ok: true as const };
  });
