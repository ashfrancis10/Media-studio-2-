import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { defaultCopy, useSiteCopy } from "@/lib/copy";
import { fetchPublishedCopy } from "@/lib/published-copy";

export const Route = createFileRoute("/reviews")({
  loader: () => fetchPublishedCopy(),
  component: Reviews,
});

function Reviews() {
  const published = Route.useLoaderData();
  const local = useSiteCopy();
  const saved = (published ?? local).stories.filter(
    (story) => story.quote.trim() && !["Mara Ellison", "Tom Beddoe", "Helen Crowe"].includes(story.name.trim()),
  );
  const current = defaultCopy.stories.filter((story) => story.quote.trim());
  const reviews = saved.some((story) => story.quote.includes("free guidance")) ? saved : current;

  return (
    <main className="min-h-svh bg-sand pt-24 pb-16 text-kelp">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-5 py-14">
        <p className="kicker justify-start">Reviews</p>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.2rem)] leading-none">What clients say</h1>
        {reviews.length === 0 ? (
          <p className="mt-8 text-kelp">Client feedback will appear here.</p>
        ) : (
          <ul className="mt-10 grid gap-8">
            {reviews.map((review) => (
              <li key={`${review.name}-${review.quote}`} className="border-t border-line pt-8">
                <blockquote className="font-display text-[clamp(1.5rem,3vw,2.1rem)] leading-snug">“{review.quote}”</blockquote>
                {review.name || review.role ? (
                  <p className="mt-4 text-sm">
                    {review.name}
                    {review.role ? <span className="text-mist"> · {review.role}</span> : null}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
      <SiteFooter />
    </main>
  );
}
