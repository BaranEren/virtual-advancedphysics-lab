// A bench saved as a file: the student downloads it and hands it in with the
// CSV; the instructor's copy opens it and shows the full key of that bench.
// It holds data only (the saved bench and the notes), never the page itself.
// The text is encoded and carries a check value, so a file edited by hand is
// refused. The check keeps out casual edits; it is not a cryptographic seal.

import type { SavedBench, StoredSnapshot } from './persist';

const MAGIC = 'EREN-ACADEMIC-BENCH-1';
const SALT = 'ea-bench|v1|7f3c91d2e4b8';

/** 53-bit string hash (cyrb53), as 14 hex digits. */
function hash(text: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

function fromBase64(b64: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/** The file text for a bench of lab `lab`. */
export function benchFileText<T extends StoredSnapshot>(lab: string, bench: SavedBench<T>): string {
  const body = toBase64(JSON.stringify({ lab, ...bench }));
  return [MAGIC, body, hash(SALT + body)].join('\n');
}

/** Reads a bench file; the bench, or why it was refused ('format', 'edited' or 'lab'). */
export function readBenchFile<T extends StoredSnapshot>(
  lab: string,
  text: string,
): { bench: SavedBench<T> } | { error: 'format' | 'edited' | 'lab' } {
  const [magic, body, check] = text.trim().split(/\r?\n/);
  if (magic !== MAGIC || !body || !check) return { error: 'format' };
  if (hash(SALT + body) !== check.trim()) return { error: 'edited' };
  let data: { lab?: string; snapshot?: T; notes?: string };
  try {
    data = JSON.parse(fromBase64(body));
  } catch {
    return { error: 'format' };
  }
  if (data.lab !== lab) return { error: 'lab' };
  if (!data.snapshot || data.snapshot.version !== 1 || !(data.snapshot.seed > 0)) return { error: 'format' };
  return { bench: { snapshot: data.snapshot, notes: data.notes ?? '' } };
}
