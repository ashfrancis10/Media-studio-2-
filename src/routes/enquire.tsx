import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { INSTAGRAM } from "@/lib/films";

export const Route = createFileRoute("/enquire")({ component: Enquire });

const STUDIO_EMAIL = "samantha.jane.paine@gmail.com";
const kinds = ["Content session", "Content training", "Social management", "An event or an occasion"];

function Enquire() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [kind, setKind] = useState(kinds[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    const details = {
      name: name.trim(),
      business: business.trim(),
      kind,
      message: message.trim(),
    };
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: details.name,
          business: details.business,
          need: details.kind,
          message: details.message,
          _subject: `Enquiry from ${details.name} — ${details.business}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!response.ok) throw new Error("Could not send");
      setStatus("sent");
      setName("");
      setBusiness("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="kicker justify-start">Enquire</p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] leading-none">Let's bring your brand and vision to life</h1>
          <p className="mt-5 text-kelp">Send a note and it goes straight to the studio.</p>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm">
            Or message on Instagram
          </a>
        </div>
        <form onSubmit={onSubmit} className="md:col-span-7">
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm">
              Your name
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
              <legend className="text-sm">What do you need help with?</legend>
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
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex min-h-11 items-center justify-center bg-sea px-5 text-sm text-sand disabled:opacity-60"
            >
              {status === "sending" ? "Sending" : "Send"}
            </button>
          </div>
          {status === "sent" ? (
            <p className="mt-6 border border-line bg-foam px-4 py-4 text-sm" role="status">
              Sent.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="mt-6 border border-line bg-foam px-4 py-4 text-sm" role="status">
              That didn’t send. Try again, or message on Instagram.
            </p>
          ) : null}
        </form>
      </div>
      <SiteFooter />
    </main>
  );
}
