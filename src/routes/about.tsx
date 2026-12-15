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
              With several years experience in social media, I’ve developed a real passion for visual
              storytelling and finding creative ways to bring businesses to life online.
            </p>
            <p>
              I love capturing the details that make a business unique, from the people and personality behind
              the brand to the products, services and little moments that tell its story.
            </p>
            <p>
              My approach is natural, considered and tailored to each business. I believe good content should do
              more than simply fill a feed. It should give people a feel for your business, help you connect
              with your audience and make them want to know more.
            </p>
            <p>
              Whether I’m creating content, sharing ideas or helping a team build confidence in capturing their
              own, my aim is always the same: to make showing up online feel a little easier and a lot more
              creative.
            </p>
          </div>
          <a href="/enquire" className="mt-8 inline-flex min-h-11 items-center bg-ink px-5 font-mono text-xs tracking-widest text-sand uppercase">
            Send me a message
          </a>
        </div>
        <figure className="md:col-span-5 md:col-start-8">
          <img src="/about.jpg?v=1" alt="Sammi walking with her dog" className="w-full object-cover" />
        </figure>
      </div>
      <SiteFooter />
    </main>
  );
}
