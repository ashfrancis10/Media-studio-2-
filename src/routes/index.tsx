import { createFileRoute } from "@tanstack/react-router";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { StudioLogo } from "@/components/studio-logo";
import { IntroScreen } from "@/components/intro-screen";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { films, HANDLE, INSTAGRAM, offers, projects } from "@/lib/films";
import { defaultCopy, useSiteCopy } from "@/lib/copy";
import { fetchPublishedCopy } from "@/lib/published-copy";

export const Route = createFileRoute("/")({
  loader: () => fetchPublishedCopy(),
  head: () => ({
    links: [{ rel: "preload", href: films[0].src, as: "video" }],
  }),
  component: Home,
});

function Home() {
  const published = Route.useLoaderData();
  const local = useSiteCopy();
  const copy = published ?? local;
  const opening = films[0];
  const [muted, setMuted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [projectId, setProjectId] = useState<string | null>(null);
  const [projectMuted, setProjectMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const projectRef = useRef<HTMLVideoElement>(null);
  const activeProject = projects.find((project) => project.id === projectId) ?? null;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;
    const start = () => {
      video.muted = muted;
      const attempt = video.play();
      if (!attempt) return;
      void attempt.catch(() => {
        if (!video.muted) {
          video.muted = true;
          setMuted(true);
        }
        void video.play().catch(() => {});
      });
    };
    start();
    video.addEventListener("canplay", start);
    return () => video.removeEventListener("canplay", start);
  }, [opening.src, muted, reduceMotion]);

  useEffect(() => {
    const video = projectRef.current;
    if (!video || !activeProject) return;
    video.muted = projectMuted;
    if (!reduceMotion) void video.play().catch(() => {});
  }, [activeProject, projectMuted, reduceMotion]);

  return (
    <>
      <IntroScreen />
      <SiteHeader />
      <main className="bg-sand text-kelp">
        <section id="hero" className="hero">
          <div className="hero-media">
            <video
              ref={videoRef}
              poster={opening.poster}
              src={opening.src}
              muted={muted}
              loop
              playsInline
              autoPlay={!reduceMotion}
              controls={reduceMotion}
              preload="auto"
            />
            <div className="hero-shade" />
            <StudioLogo className="film-logo film-logo-tr" />
          </div>
          <div className="hero-copy">
            <div className="hero-title-wrap">
              {opening.kicker ? <p className="kicker">{opening.kicker}</p> : null}
              <h1 className="display hero-title">
                <span>{copy.heroLine1}</span>
                <span>{copy.heroLine2}</span>
              </h1>
              {opening.line ? <p className="lead mt-4 text-sand/90">{opening.line}</p> : null}
            </div>
            <div className="hero-actions">
              <a href="/enquire" className="inline-flex min-h-11 items-center px-2 font-mono text-xs tracking-widest uppercase">
                Send me a message
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center px-2 font-mono text-xs tracking-widest uppercase">
                Instagram
              </a>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center border border-sand/40"
                onClick={() =>
                  setMuted((value) => {
                    const next = !value;
                    if (!next) setProjectMuted(true);
                    return next;
                  })
                }
                aria-label={muted ? "Sound off" : "Sound on"}
                aria-pressed={!muted}
              >
                {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
            </div>
          </div>
        </section>

        <section className="section text-center">
          <h2 className="mx-auto max-w-3xl text-[clamp(1.65rem,3.4vw,2.4rem)] leading-snug">{copy.introTitle}</h2>
          <p className="lead mx-auto mt-6 text-kelp">{copy.introBody}</p>
        </section>

        <section id="features" className="section pt-0">
          <div className="mx-auto max-w-6xl">
            <h2 className="kicker mb-8 justify-start">Features</h2>
            <div className="feature-grid">
              {copy.features.map((feature) => (
                <article key={feature.n} className="feature-item">
                  <p className="font-mono text-xs tracking-widest text-sea">{feature.n}</p>
                  <strong>{feature.title}</strong>
                  <div className="mt-2 space-y-2 text-sm leading-relaxed text-mist">
                    {feature.body.split(/\n\s*\n/).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section pt-0">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <h2 className="kicker justify-start">Projects</h2>
              <p className="max-w-sm text-sm text-mist">{copy.projectsNote}</p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => {
                const open = project.id === projectId;
                return (
                  <article key={project.id} className={open ? "project-block on" : "project-block"}>
                    <button
                      type="button"
                      className={open ? "project-row on" : "project-row"}
                      onClick={() => setProjectId((current) => (current === project.id ? null : project.id))}
                      aria-pressed={open}
                      aria-expanded={open}
                    >
                      <img src={project.poster} alt="" />
                      <strong>{copy.projects[index].name}</strong>
                      <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
                        <path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" />
                      </svg>
                      <em>{copy.projects[index].tags}</em>
                    </button>
                    {open ? (
                      <div className="project-stage">
                        <video
                          key={project.id}
                          ref={projectRef}
                          poster={project.poster}
                          src={project.src}
                          muted={projectMuted}
                          loop
                          playsInline
                          autoPlay={!reduceMotion}
                          controls={reduceMotion}
                          preload="metadata"
                        />
                        <button
                          type="button"
                          className="project-sound"
                          onClick={() =>
                            setProjectMuted((value) => {
                              const next = !value;
                              if (!next) setMuted(true);
                              return next;
                            })
                          }
                          aria-label={projectMuted ? "Sound off" : "Sound on"}
                          aria-pressed={!projectMuted}
                        >
                          {projectMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                        </button>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="services" className="section pt-0">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-end md:justify-between">
              <h2 className="kicker justify-start">What we make</h2>
              <p className="max-w-md text-mist">{copy.servicesNote}</p>
            </div>
            <div className="offer-grid">
              {offers.map((offer, index) => (
                <a key={offer.poster + index} href="/enquire" className="offer-card">
                  <img src={offer.poster} alt="" />
                  <span>
                    {copy.offers[index].title}
                    <small className="mt-1 block font-mono text-xs tracking-widest uppercase text-sand/80">
                      {copy.offers[index].body}
                    </small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="questions" className="section pt-0">
          <div className="mx-auto max-w-3xl">
            <h2 className="kicker mb-8 justify-start">Frequently Asked Questions</h2>
            <div className="border-t border-line">
              {(copy.faqs.some((item) => item.q.includes("what content to create")) ? copy.faqs : defaultCopy.faqs).map((item) => (
                <details key={item.q} className="group border-b border-line">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg leading-snug">
                    {item.q}
                    <span className="font-mono text-sm text-mist group-open:hidden" aria-hidden="true">
                      +
                    </span>
                    <span className="hidden font-mono text-sm text-mist group-open:inline" aria-hidden="true">
                      –
                    </span>
                  </summary>
                  <div className="max-w-2xl space-y-3 pb-5 text-sm leading-relaxed text-mist">
                    {item.a.split(/\n\s*\n/).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section pt-0">
          <div className="mx-auto max-w-3xl border border-line px-6 py-16 text-center sm:px-12">
            <h2 className="font-display text-[clamp(2.1rem,5vw,3.5rem)] leading-none">
              {/Think John Lewis|Even John Lewis|So why should you bother/.test(copy.closeLine)
                ? defaultCopy.closeKicker
                : copy.closeKicker}
            </h2>
            <div className="mx-auto mt-8 max-w-xl space-y-4 text-sm leading-relaxed text-mist">
              {(/Think John Lewis|Even John Lewis|So why should you bother/.test(copy.closeLine)
                ? defaultCopy.closeLine
                : copy.closeLine
              )
                .split(/\n\s*\n/)
                .map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            <p className="mt-4 text-mist">{HANDLE}</p>
            <a href="/enquire" className="mt-8 inline-flex min-h-11 items-center bg-ink px-5 font-mono text-xs tracking-widest text-sand uppercase">
              Enquire
            </a>
          </div>
        </section>

        <SiteFooter cinematic />
      </main>
    </>
  );
}
