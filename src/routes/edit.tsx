import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { EditLock } from "@/components/edit-lock";
import { defaultCopy, loadCopy, resetCopy, saveCopy, type SiteCopy } from "@/lib/copy";
import { EDIT_PASSWORD, editUnlocked } from "@/lib/edit-gate";
import { clearPublishedCopy, fetchPublishedCopy, publishSiteCopy } from "@/lib/published-copy";
import { listEnquiries, type Enquiry } from "@/lib/send-enquiry";

export const Route = createFileRoute("/edit")({ component: EditCopy });

function EditCopy() {
  const router = useRouter();
  const [draft, setDraft] = useState<SiteCopy>(defaultCopy);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState<Enquiry[]>([]);

  useEffect(() => {
    setOpen(editUnlocked());
    void fetchPublishedCopy()
      .then((published) => setDraft(published ?? loadCopy()))
      .catch(() => setDraft(loadCopy()));
    void listEnquiries({ data: { password: EDIT_PASSWORD } })
      .then(setNotes)
      .catch(() => setNotes([]));
  }, []);

  if (!open) {
    return (
      <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
        <SiteHeader />
        <div className="mx-auto max-w-sm px-5 py-20">
          <p className="kicker justify-start">Edit text</p>
          <h1 className="mt-4 text-4xl leading-none">Password</h1>
          <EditLock className="mt-6" onUnlock={() => setOpen(true)} />
        </div>
      </main>
    );
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSaved(false);
    try {
      await publishSiteCopy({ data: { password: EDIT_PASSWORD, copy: draft } });
      saveCopy(draft);
      await router.invalidate();
      setSaved(true);
    } catch {
      setError("Could not save. Try again.");
    }
  }

  async function onReset() {
    setError("");
    setSaved(false);
    try {
      await clearPublishedCopy({ data: { password: EDIT_PASSWORD } });
      resetCopy();
      setDraft(defaultCopy);
    } catch {
      setError("Could not reset. Try again.");
    }
  }

  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <form onSubmit={onSubmit} className="mx-auto grid max-w-3xl gap-10 px-5 py-14">
        <div>
          <p className="kicker justify-start">Edit text</p>
          <h1 className="mt-4 text-4xl leading-none sm:text-5xl">Change the words on the site.</h1>
          <p className="mt-4 text-mist">Saves the words into the site. Pictures and films stay as they are.</p>
        </div>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Opening</legend>
          <Field label="First line" value={draft.heroLine1} onChange={(heroLine1) => setDraft({ ...draft, heroLine1 })} />
          <Field label="Second line" value={draft.heroLine2} onChange={(heroLine2) => setDraft({ ...draft, heroLine2 })} />
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Intro</legend>
          <Field label="Heading" value={draft.introTitle} onChange={(introTitle) => setDraft({ ...draft, introTitle })} />
          <Field label="Paragraph" value={draft.introBody} onChange={(introBody) => setDraft({ ...draft, introBody })} rows={4} />
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Features</legend>
          {draft.features.map((feature, index) => (
            <div key={feature.n} className="grid gap-3 border-t border-line pt-4">
              <Field
                label={`${feature.n} title`}
                value={feature.title}
                onChange={(title) => patchList(setDraft, "features", index, { title })}
              />
              <Field
                label={`${feature.n} text`}
                value={feature.body}
                rows={3}
                onChange={(body) => patchList(setDraft, "features", index, { body })}
              />
            </div>
          ))}
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">What we make</legend>
          <Field label="Note" value={draft.servicesNote} rows={3} onChange={(servicesNote) => setDraft({ ...draft, servicesNote })} />
          {draft.offers.map((offer, index) => (
            <div key={index} className="grid gap-3 border-t border-line pt-4">
              <Field label="Title" value={offer.title} onChange={(title) => patchList(setDraft, "offers", index, { title })} />
              <Field label="Line" value={offer.body} rows={2} onChange={(body) => patchList(setDraft, "offers", index, { body })} />
            </div>
          ))}
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Projects</legend>
          <Field label="Note" value={draft.projectsNote} rows={3} onChange={(projectsNote) => setDraft({ ...draft, projectsNote })} />
          {draft.projects.map((project, index) => (
            <div key={index} className="grid gap-3 border-t border-line pt-4">
              <Field label="Name" value={project.name} onChange={(name) => patchList(setDraft, "projects", index, { name })} />
              <Field label="Tags" value={project.tags} onChange={(tags) => patchList(setDraft, "projects", index, { tags })} />
            </div>
          ))}
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Reviews</legend>
          {draft.stories.map((story, index) => (
            <div key={index} className="grid gap-3 border-t border-line pt-4">
              <Field
                label="Feedback"
                value={story.quote}
                rows={3}
                onChange={(quote) => patchList(setDraft, "stories", index, { quote })}
              />
              <Field label="Name" value={story.name} onChange={(name) => patchList(setDraft, "stories", index, { name })} />
              <Field
                label="Business"
                value={story.role}
                onChange={(role) => patchList(setDraft, "stories", index, { role })}
              />
              <button
                type="button"
                className="justify-self-start text-sm"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    stories: current.stories.filter((_, itemIndex) => itemIndex !== index),
                  }))
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="justify-self-start border border-line px-4 py-2 text-sm"
            onClick={() =>
              setDraft((current) => ({
                ...current,
                stories: [...current.stories, { quote: "", name: "", role: "" }],
              }))
            }
          >
            Add a review
          </button>
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Questions</legend>
          {draft.faqs.map((item, index) => (
            <div key={index} className="grid gap-3 border-t border-line pt-4">
              <Field label="Question" value={item.q} onChange={(q) => patchList(setDraft, "faqs", index, { q })} />
              <Field label="Answer" value={item.a} rows={3} onChange={(a) => patchList(setDraft, "faqs", index, { a })} />
              <button
                type="button"
                className="justify-self-start text-sm"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    faqs: current.faqs.filter((_, itemIndex) => itemIndex !== index),
                  }))
                }
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="justify-self-start border border-line px-4 py-2 text-sm"
            onClick={() => setDraft((current) => ({ ...current, faqs: [...current.faqs, { q: "", a: "" }] }))}
          >
            Add a question
          </button>
        </fieldset>

        <fieldset className="grid gap-4">
          <legend className="font-mono text-xs tracking-widest uppercase">Close</legend>
          <Field label="Kicker" value={draft.closeKicker} onChange={(closeKicker) => setDraft({ ...draft, closeKicker })} />
          <Field label="Line" value={draft.closeLine} rows={2} onChange={(closeLine) => setDraft({ ...draft, closeLine })} />
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="inline-flex min-h-11 items-center bg-ink px-5 font-mono text-xs tracking-widest text-sand uppercase">
            Save
          </button>
          <button type="button" onClick={onReset} className="inline-flex min-h-11 items-center px-3 text-sm">
            Reset to original
          </button>
          <Link to="/" className="inline-flex min-h-11 items-center px-3 text-sm">
            Back to the site
          </Link>
        </div>
        {saved ? (
          <p role="status" className="text-sm">
            Saved.
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-sm">
            {error}
          </p>
        ) : null}
        <section className="grid gap-4">
          <h2 className="font-mono text-xs tracking-widest uppercase">Enquiries</h2>
          {notes.length === 0 ? (
            <p className="text-sm text-mist">No notes yet.</p>
          ) : (
            <ul className="grid gap-4">
              {notes.map((note) => (
                <li key={note.id} className="border border-line bg-foam px-4 py-4">
                  <p className="text-xs text-mist">
                    {note.kind} · {note.name}
                  </p>
                  <p className="mt-1 font-display text-2xl">{note.business}</p>
                  <p className="mt-2 text-sm">{note.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </form>
      <SiteFooter />
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  rows = 1,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}) {
  const className = "min-h-11 w-full border border-line bg-foam px-3 py-2 text-base text-ink";
  return (
    <label className="grid gap-2 text-sm">
      {label}
      {rows > 1 ? (
        <textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} className={className} />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className={className} />
      )}
    </label>
  );
}

function patchList<K extends "features" | "offers" | "projects" | "films" | "stories" | "faqs">(
  setDraft: (value: SiteCopy | ((current: SiteCopy) => SiteCopy)) => void,
  key: K,
  index: number,
  patch: Partial<SiteCopy[K][number]>,
) {
  setDraft((current) => {
    const next = current[key].map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item));
    return { ...current, [key]: next };
  });
}
