import { useState, type FormEvent } from "react";
import { unlockEdit } from "@/lib/edit-gate";

export function EditLock({ onUnlock, className }: { onUnlock: () => void; className?: string }) {
  const [password, setPassword] = useState("");
  const [wrong, setWrong] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (unlockEdit(password)) {
      onUnlock();
      return;
    }
    setWrong(true);
  }

  return (
    <form className={className ?? "edit-lock"} onSubmit={onSubmit}>
      <label className="grid gap-2 text-sm">
        Password
        <input
          type="password"
          value={password}
          autoFocus
          autoComplete="current-password"
          onChange={(event) => {
            setPassword(event.target.value);
            setWrong(false);
          }}
          className="min-h-11 border border-line bg-foam px-3 text-base text-ink"
        />
      </label>
      <button type="submit" className="mt-3 inline-flex min-h-11 items-center bg-ink px-4 font-mono text-xs tracking-widest text-sand uppercase">
        Open
      </button>
      {wrong ? <p className="mt-2 text-sm">Wrong password.</p> : null}
    </form>
  );
}
