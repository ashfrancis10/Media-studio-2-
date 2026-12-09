import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HANDLE, INSTAGRAM } from "@/lib/films";
import { loadNotes, saveNote, type Note } from "@/lib/notes";

export const Route = createFileRoute("/enquire")({ component: Enquire });

const kinds = ["Reels", "Social management", "Stills", "A place or event"];

function Enquire() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [latest, setLatest] = useState<Note | null>(null);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const note = saveNote({
      name: name.trim(),
      business: business.trim(),
      kind,
      message: message.trim(),
    });
    setLatest(note);
    setNotes(loadNotes());
    setName("");
    setBusiness("");
    setMessage("");
  }

  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="kicker justify-start">Enquire</p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] leading-none">What should we post, or film?</h1>
          <p className="mt-5 text-kelp">
            A note stays on this device. For a reply, message {HANDLE} on Instagram — that is where the
            studio actually is.
          </p>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm">
            Open Instagram
          </a>
        </div>
        <form onSubmit={onSubmit} className="md:col-span-7">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm">
              Name
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="min-h-11 border border-line bg-foam px-3 text-base text-ink"
                autoComplete="name"
              />
            </label>
            <label className="grid gap-2 text-sm">
              Business or place
              <input
                required
                value={business}
                onChange={(event) => setBusiness(event.target.value)}
                className="min-h-11 border border-line bg-foam px-3 text-base text-ink"
              />
            </label>
            <fieldset className="grid gap-2">
              <legend className="text-sm">What do you need?</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {kinds.map((option) => (
                  <label
                    key={option}
                    className={
                      kind === option
                        ? "flex min-h-11 items-center gap-3 border border-ink bg-ink px-3 text-sm text-sand"
                        : "flex min-h-11 items-center gap-3 border border-line bg-foam px-3 text-sm"
                    }
                  >
                    <input
                      type="radio"
                      name="kind"
                      value={option}
                      checked={kind === option}
                      onChange={() => setKind(option)}
                      className="size-4 accent-copper"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-2 text-sm">
              A few lines
              <textarea
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={5}
                className="border border-line bg-foam px-3 py-3 text-base text-ink"
              />
            </label>
            <button type="submit" className="inline-flex min-h-11 items-center justify-center bg-sea px-5 text-sm text-sand">
              Keep this note
            </button>
          </div>
          {latest ? (
            <p className="mt-6 border border-line bg-foam px-4 py-4 text-sm" role="status">
              Saved as <span className="tabular-nums">{latest.id}</span>. It lives in this browser only.
              Message {HANDLE} if you want the studio to see it.
            </p>
          ) : null}
          {notes.length > 0 ? (
            <ul className="mt-8 border-t border-line">
              {notes.map((note) => (
                <li key={note.id} className="border-b border-line py-4">
                  <p className="text-xs tabular-nums text-mist">
                    {note.id} · {note.kind}
                  </p>
                  <p className="mt-1 font-display text-xl">{note.business}</p>
                  <p className="mt-1 text-sm text-kelp">{note.message}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </form>
      </div>
      <SiteFooter />
    </main>
  );
}
