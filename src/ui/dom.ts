export function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function $(root: ParentNode, sel: string): HTMLElement {
  const el = root.querySelector(sel);
  if (!el) throw new Error(`missing ${sel}`);
  return el as HTMLElement;
}

let toastTimer: number | undefined;
export function toast(message: string, kind: 'info' | 'warn' = 'info'): void {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = message;
  el.className = `toast show ${kind}`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el!.classList.remove('show'), 4200);
}

/** Save text as a file; falls back to copying when downloads are blocked. */
export function saveText(filename: string, text: string, mime = 'text/csv'): void {
  try {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch {
    void copyText(text);
  }
}

export async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    toast('Copied to the clipboard. Paste it into Excel, Origin or Python.');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.append(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast('Copied to the clipboard.');
  }
}

const keyShown = new WeakMap<HTMLElement, string>();
const keyWatched = new WeakSet<HTMLElement>();
let keyPressed = false;
let keyListening = false;

/**
 * Put the Instructor key's tables into its drawer. The drawer is left as it
 * is when nothing in it changed, while the reader holds the mouse down in it,
 * and while text in it is selected, so values can be selected and copied while
 * lab time runs; it catches up once the selection is gone.
 */
export function setKeyHtml(el: HTMLElement, html: string): void {
  if (!keyListening) {
    keyListening = true;
    const release = () => (keyPressed = false);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
  }
  if (!keyWatched.has(el)) {
    keyWatched.add(el);
    el.addEventListener('pointerdown', () => (keyPressed = true));
  }
  if (keyShown.get(el) === html) return;
  if (keyPressed) return;
  const sel = document.getSelection();
  if (sel && !sel.isCollapsed && sel.rangeCount && el.contains(sel.getRangeAt(0).commonAncestorContainer)) return;
  el.innerHTML = html;
  keyShown.set(el, html);
}
