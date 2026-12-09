import { useEffect, useState } from "react";
import { features, films, offers, projects, stories } from "@/lib/films";

export type SiteCopy = {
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
};

const KEY = "media-studio-copy";

export const defaultCopy: SiteCopy = {
  introTitle: "Social content for businesses, places and events.",
  introBody:
    "The Media Studio is a North Devon content studio. We make the reels, the stills, and the plan that keeps a feed sounding like the business — not like everyone else.",
  servicesNote: "Reels, photography, social management and direction. Built to be posted.",
  projectsNote: "The Blue Ball Inn, Boringdon, and a salon on the chair.",
  filmsNote: "Play one in the frame above. Three shapes of the work.",
  closeKicker: "North Devon",
  closeLine: "Beautiful places tell their own story.",
  films: films.map(({ id, title, kicker, line, tags }) => ({ id, title, kicker, line, tags })),
  features: features.map(({ n, title, body }) => ({ n, title, body })),
  offers: offers.map(({ title, body }) => ({ title, body })),
  projects: projects.map(({ name, tags }) => ({ name, tags })),
  stories: stories.map(({ quote, name, role }) => ({ quote, name, role })),
};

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
        if (
          !savedItem ||
          /placeholder|^project (one|two|three|four)$/i.test(savedItem.name) ||
          /^(Harbour Room|Kiln & Co\.|Orchard Supper|North Lane Rooms)$/.test(savedItem.name)
        ) {
          return item;
        }
        return { ...item, ...savedItem };
      }),
      stories: defaultCopy.stories.map((item, index) => {
        const savedItem = saved.stories?.[index];
        if (!savedItem || /placeholder/i.test(`${savedItem.quote} ${savedItem.name} ${savedItem.role}`)) return item;
        return { ...item, ...savedItem };
      }),
    };
  } catch {
    return defaultCopy;
  }
}

function pickStrings(saved: Partial<SiteCopy>): Partial<SiteCopy> {
  const next: Partial<SiteCopy> = {};
  const keys = [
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
