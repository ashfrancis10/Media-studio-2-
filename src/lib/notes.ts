export type Note = {
  id: string;
  name: string;
  business: string;
  kind: string;
  message: string;
  createdAt: string;
};

const KEY = "media-studio-notes";

export function loadNotes(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Note[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveNote(input: Omit<Note, "id" | "createdAt">): Note {
  const note: Note = {
    ...input,
    id: makeId(),
    createdAt: new Date().toISOString(),
  };
  const next = [note, ...loadNotes()].slice(0, 12);
  localStorage.setItem(KEY, JSON.stringify(next));
  return note;
}

function makeId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let id = "MS-";
  for (const byte of bytes) id += alphabet[byte % alphabet.length];
  return id;
}
