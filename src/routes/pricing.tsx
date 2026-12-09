import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/pricing")({ component: Pricing });

const feed = [
  "12 Instagram posts per calendar month, aiming for 2–3 a week, with weekend coverage when it helps.",
  "A mix of reels, photos, and product-focused content, shaped around the business, its surroundings, and its personality.",
  "Captions and hashtag suggestions for each post.",
];

const stories = [
  "Regular Stories between posts, so the page stays active.",
  "Products, behind-the-scenes moments, updates, new offerings, and seasonal features.",
  "Posts scheduled in advance through Meta Business Suite, with shared access so you can see what is coming.",
];

const profile = [
  "A refreshed bio that says what the business is and what it offers.",
  "Updated Story Highlights and cover images.",
  "A profile that matches the brand, not a template.",
];

const support = [
  "A shared album for the photos and videos being prepared.",
  "Weekly notes on what is coming, and what is needed.",
  "Simple guidance for filming and photographing on a phone.",
  "Fresh ideas so the page stays relevant.",
];

function Pricing() {
  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-5 py-14">
        <p className="kicker justify-start">Pricing</p>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] leading-none">Monthly Instagram package</h1>
        <p className="mt-4 text-mist">Content planning, creation, and scheduling.</p>
        <p className="mt-8 text-[clamp(3rem,8vw,4.6rem)] leading-none">£125</p>
        <p className="mt-2 font-mono text-xs tracking-widest uppercase text-mist">Per calendar month</p>

        <section className="mt-14">
          <h2 className="text-2xl">What is included</h2>
          <PriceBlock title="Content planning and feed posts" items={feed} />
          <PriceBlock title="Instagram Stories and scheduling" items={stories} />
          <PriceBlock title="Profile and brand presentation" items={profile} />
          <PriceBlock title="Ongoing support" items={support} />
        </section>

        <section className="mt-14 border-t border-line pt-10">
          <h2 className="text-2xl">More than posting</h2>
          <p className="mt-4">
            An Instagram page is often the first place someone looks. The aim is to make it work like a small
            site: who you are, what you offer, and how it feels before they arrive.
          </p>
          <p className="mt-4">
            The Media Studio handles planning, captions, creative direction, the profile, and scheduling. You
            send new photos, videos, updates, and ideas as they happen.
          </p>
        </section>

        <section className="mt-14 border-t border-line pt-10">
          <p className="kicker justify-start">Additional</p>
          <h2 className="mt-4 text-[clamp(2rem,5vw,3rem)] leading-none">In-person content session</h2>
          <p className="mt-6 text-[clamp(2.4rem,6vw,3.4rem)] leading-none">£85</p>
          <p className="mt-2 font-mono text-xs tracking-widest uppercase text-mist">Per session</p>
          <p className="mt-6">
            About every three months, if you need fresh photography and video. Up to two hours: natural photos,
            short reels, product, the room, and behind the scenes. The material stays in the library for later posts.
          </p>
        </section>

        <section className="mt-14 border-t border-line pt-10">
          <h2 className="text-2xl">A few things to note</h2>
          <p className="mt-4">
            The monthly package covers planning, preparation, captions, and scheduling. Day-to-day inbox
            management, replies to customer enquiries, and in-person sessions are not included.
          </p>
          <p className="mt-4">
            Questions and preferences are welcome. The content has to feel like the business. The studio will
            take that on, and also say what it thinks will work.
          </p>
          <a
            href="/enquire"
            className="mt-8 inline-flex min-h-11 items-center bg-ink px-5 font-mono text-xs tracking-widest text-sand uppercase"
          >
            Enquire
          </a>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}

function PriceBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-8 border-t border-line pt-6">
      <h3 className="text-lg">{title}</h3>
      <ul className="mt-3 grid gap-3">
        {items.map((item) => (
          <li key={item} className="text-kelp">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
