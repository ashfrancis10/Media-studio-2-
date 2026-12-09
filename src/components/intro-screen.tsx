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
        <div className="intro-cam-wrap" aria-hidden="true">
          <div className="intro-cam">
            <div className="cam-body">
              <div className="cam-face cam-front" />
              <div className="cam-face cam-back" />
              <div className="cam-face cam-right" />
              <div className="cam-face cam-left" />
              <div className="cam-face cam-top" />
              <div className="cam-face cam-bottom" />
            </div>
            <div className="cam-lens" />
            <div className="cam-flash" />
            <div className="cam-shutter" />
          </div>
        </div>
        <p className="intro-name">The Media Studio</p>
      </div>
    </div>
  );
}
