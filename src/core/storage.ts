// Browser storage that never throws: private windows, blocked site data or a
// full quota simply mean nothing is remembered. 'local' keeps data after the
// browser is closed; 'session' only for the life of the tab, reloads included.

export type StorageArea = 'local' | 'session';

const area = (a: StorageArea): Storage => (a === 'session' ? sessionStorage : localStorage);

export function load<T>(key: string, from: StorageArea = 'local'): T | null {
  try {
    const raw = area(from).getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function save(key: string, value: unknown, to: StorageArea = 'local'): boolean {
  try {
    area(to).setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function remove(key: string, from: StorageArea = 'local'): void {
  try {
    area(from).removeItem(key);
  } catch {
    /* nothing to do */
  }
}
