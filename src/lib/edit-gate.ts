const KEY = "media-studio-edit";

export const EDIT_PASSWORD = "studio";

export function editUnlocked() {
  if (typeof sessionStorage === "undefined") return false;
  return sessionStorage.getItem(KEY) === "1";
}

export function unlockEdit(password: string) {
  if (password !== EDIT_PASSWORD) return false;
  sessionStorage.setItem(KEY, "1");
  return true;
}
