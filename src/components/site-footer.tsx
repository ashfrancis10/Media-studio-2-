import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { EditLock } from "@/components/edit-lock";
import { editUnlocked } from "@/lib/edit-gate";
import { HANDLE, INSTAGRAM } from "@/lib/films";

function EditPin() {
  const navigate = useNavigate();
  const [ask, setAsk] = useState(false);

  return (
    <div className="edit-pin-wrap">
      <button
        type="button"
        className="edit-pin"
        onClick={() => {
          if (editUnlocked()) {
            void navigate({ to: "/edit" });
            return;
          }
          setAsk((value) => !value);
        }}
      >
        Edit
      </button>
      {ask ? <EditLock onUnlock={() => void navigate({ to: "/edit" })} /> : null}
    </div>
  );
}

export function SiteFooter({ cinematic = false }: { cinematic?: boolean }) {
  if (!cinematic) {
    return (
      <footer className="border-t border-line px-5 py-10 text-sm text-mist">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p>The Media Studio · North Devon · social content</p>
            <EditPin />
          </div>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-kelp">
            {HANDLE}
          </a>
        </div>
      </footer>
    );
  }

  return (
    <footer className="wordmark-footer">
      <img src="/films/events.jpg" alt="" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent" />
      <div className="relative z-10 flex w-full flex-col items-center pb-12">
        <p>The Media Studio</p>
        <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center font-mono text-xs tracking-widest uppercase">
          {HANDLE}
        </a>
        <EditPin />
      </div>
    </footer>
  );
}