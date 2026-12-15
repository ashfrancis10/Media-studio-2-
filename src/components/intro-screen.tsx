import { useEffect, useState } from "react";

export function IntroScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setDone(true), reduce ? 0 : 1450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={done ? "intro done" : "intro"} aria-hidden={done}>
      <div className="intro-brand">
        <div className="intro-phone-wrap" aria-hidden="true">
          <div className="intro-phone">
            <div className="phone-screen">
              <div className="phone-island" />
              <div className="phone-flash" />
            </div>
          </div>
        </div>
        <div className="intro-spin" aria-hidden="true" />
        <p className="intro-name">The Media Studio</p>
      </div>
    </div>
  );
}
