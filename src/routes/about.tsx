import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/about")({ component: About });

function About() {
  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-5 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="kicker justify-start">About me</p>
          <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] leading-none">I'm Sammi.</h1>
          <div className="mt-6 grid gap-4 text-kelp">
            <p>
              I run The Media Studio in North Devon. I make natural, considered content for businesses, places
              and events — the kind of film and photography that shows the people, the setting and the details
              that make a place what it is.
            </p>
            <p>
              A content session, training for your team, or ongoing help with what to post. Everything is shaped
              around your brand, so the feed feels like you before someone even walks through the door.
            </p>
          </div>
          <a href="/enquire" className="mt-8 inline-flex min-h-11 items-center bg-ink px-5 font-mono text-xs tracking-widest text-sand uppercase">
            Send me a message
          </a>
        </div>
        <figure className="md:col-span-5 md:col-start-8">
          <img src="/tiles/direction.jpg?v=8" alt="Samantha filming on location" className="aspect-[4/5] w-full object-cover" />
        </figure>
      </div>
      <SiteFooter />
    </main>
  );
}
