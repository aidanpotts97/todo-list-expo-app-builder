import 'expo-sqlite/localStorage/install';

export function readItem(key: string): string | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage.getItem(key);
}

export function writeItem(key: string, value: string) {
  if (typeof localStorage === 'undefined') {
    throw new Error('Storage is not available on this phone.');
  }
  localStorage.setItem(key, value);
}
