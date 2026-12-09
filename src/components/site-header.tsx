import { useEffect, useState } from "react";
import { INSTAGRAM } from "@/lib/films";

const links = [
  { href: "/", label: "Home", home: true },
  { href: "/#projects", label: "Projects" },
  { href: "/reels", label: "Reels" },
  { href: "/pricing", label: "Pricing" },
  { href: "/enquire", label: "Enquire" },
  { href: INSTAGRAM, label: "Instagram", external: true },
];

export function SiteHeader({ overDark = false }: { overDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    if (overDark) {
      setOnLight(false);
      return;
    }
    const hero = document.getElementById("hero");
    if (!hero) {
      setOnLight(true);
      return;
    }
    const onScroll = () => setOnLight(hero.getBoundingClientRect().bottom < 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overDark]);

  return (
    <>
      {open ? (
        <nav className={onLight ? "menu-panel on-light" : "menu-panel"} aria-label="Menu">
          <p className="kicker mb-4 justify-start opacity-70">Menu</p>
          {links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="menu-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="menu-link"
                onClick={(event) => {
                  setOpen(false);
                  if (!("home" in link) || !link.home || window.location.pathname !== "/") return;
                  event.preventDefault();
                  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
                }}
              >
                {link.label}
              </a>
            ),
          )}
        </nav>
      ) : null}
      <header className={onLight ? "menu-bar on-light" : "menu-bar"}>
        <button
          type="button"
          className="menu-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <BurgerIcon />}
        </button>
      </header>
    </>
  );
}

function BurgerIcon() {
  return (
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <path d="M0 .5h18M0 5h18M0 9.5h18" stroke="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M.4 11.6 11.6.4M.4.4l11.2 11.2" stroke="currentColor" />
    </svg>
  );
}
