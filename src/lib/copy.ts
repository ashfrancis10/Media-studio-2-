import { useEffect, useState } from "react";
import siteCopy from "@/content/site-copy.json";

export type SiteCopy = {
  heroLine1: string;
  heroLine2: string;
  introTitle: string;
  introBody: string;
  servicesNote: string;
  projectsNote: string;
  filmsNote: string;
  closeKicker: string;
  closeLine: string;
  films: { id: string; title: string; kicker: string; line: string; tags: string }[];
  features: { n: string; title: string; body: string }[];
  offers: { title: string; body: string }[];
  projects: { name: string; tags: string }[];
  stories: { quote: string; name: string; role: string }[];
  faqs: { q: string; a: string }[];
};

export const defaultCopy = siteCopy as SiteCopy;

const KEY = "media-studio-copy";

export function loadCopy(): SiteCopy {
  if (typeof window === "undefined") return defaultCopy;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultCopy;
    const saved = JSON.parse(raw) as Partial<SiteCopy>;
    return {
      ...defaultCopy,
      ...pickStrings(saved),
      films: defaultCopy.films.map((item) => {
        const savedFilm = saved.films?.find((film) => film.id === item.id);
        const kicker =
          !savedFilm?.kicker || savedFilm.kicker === "The Blue Ball Inn" || savedFilm.kicker === "The coast"
            ? item.kicker
            : savedFilm.kicker;
        const line =
          !savedFilm?.line || savedFilm.line.startsWith("A cliff, clear water") ? item.line : savedFilm.line;
        return { ...item, ...savedFilm, kicker, line, id: item.id };
      }),
      features: defaultCopy.features.map((item, index) => ({ ...item, ...saved.features?.[index], n: item.n })),
      offers: defaultCopy.offers.map((item) => {
        const savedItem = saved.offers?.find((offer) => offer.title === item.title);
        return savedItem ? { ...item, ...savedItem } : item;
      }),
      projects: defaultCopy.projects.map((item, index) => {
        const savedItem = saved.projects?.[index];
        if (!savedItem || typeof savedItem.name !== "string" || !savedItem.name.trim()) return item;
        return {
          name: savedItem.name,
          tags: typeof savedItem.tags === "string" ? savedItem.tags : item.tags,
        };
      }),
      stories: Array.isArray(saved.stories)
        ? saved.stories
            .filter((item) => item && typeof item.quote === "string" && typeof item.name === "string")
            .slice(0, 30)
            .map((item) => ({
              quote: item.quote,
              name: item.name,
              role: typeof item.role === "string" ? item.role : "",
            }))
        : defaultCopy.stories,
      faqs: Array.isArray(saved.faqs)
        ? saved.faqs
            .filter((item) => item && typeof item.q === "string" && typeof item.a === "string")
            .slice(0, 12)
            .map((item) => ({ q: item.q, a: item.a }))
        : defaultCopy.faqs,
    };
  } catch {
    return defaultCopy;
  }
}

function pickStrings(saved: Partial<SiteCopy>): Partial<SiteCopy> {
  const next: Partial<SiteCopy> = {};
  const keys = [
    "heroLine1",
    "heroLine2",
    "introTitle",
    "introBody",
    "servicesNote",
    "projectsNote",
    "filmsNote",
    "closeKicker",
    "closeLine",
  ] as const;
  for (const key of keys) {
    if (typeof saved[key] === "string" && !/placeholder/i.test(saved[key])) {
      if (key === "projectsNote" && saved[key] === "Rooms, shops, and evenings already on the feed.") continue;
      next[key] = saved[key];
    }
  }
  return next;
}

export function saveCopy(copy: SiteCopy) {
  localStorage.setItem(KEY, JSON.stringify(copy));
}

export function resetCopy() {
  localStorage.removeItem(KEY);
}

export function useSiteCopy() {
  const [copy, setCopy] = useState(defaultCopy);
  useEffect(() => {
    setCopy(loadCopy());
  }, []);
  return copy;
}
