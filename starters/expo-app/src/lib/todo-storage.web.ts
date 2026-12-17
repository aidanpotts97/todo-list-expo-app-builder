const memory = new Map<string, string>();

export function readItem(key: string): string | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage.getItem(key);
  } catch {
    // Private mode and the static server render have no usable localStorage.
  }
  return memory.get(key) ?? null;
}

export function writeItem(key: string, value: string) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(key, value);
      return;
    }
  } catch {
    // Fall through to memory so a blocked browser store does not drop the edit.
  }
  memory.set(key, value);
}
