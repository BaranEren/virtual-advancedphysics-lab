// The student and instructor texts of a lab page: the Quick start bar under
// the top bar, and the side drawers (Introduction, Procedure, Instructor key),
// of which one at a time is open.

import { $ } from './dom';
import { load, save } from '../core/storage';

export type Drawer = 'intro' | 'proc' | 'key';

export interface DrawerState {
  showIntro: boolean;
  showProc: boolean;
  showKey: boolean;
}

const FLAG: Record<Drawer, keyof DrawerState> = { intro: 'showIntro', proc: 'showProc', key: 'showKey' };

/** Open a drawer and close the others, or close it if it is already open. */
export function toggleDrawer(root: HTMLElement, ui: DrawerState, which: Drawer): void {
  const open = !ui[FLAG[which]];
  for (const d of Object.keys(FLAG) as Drawer[]) {
    ui[FLAG[d]] = open && d === which;
    $(root, `#${d}-drawer`).hidden = !ui[FLAG[d]];
  }
}

/** Show or hide the Quick start bar, and remember the choice in this browser. */
export function showQuickstart(root: HTMLElement, hiddenKey: string, show: boolean): void {
  $(root, '#quickstart').hidden = !show;
  save(hiddenKey, !show);
}

/**
 * The Introduction drawer, with the lab's own text; `differs` replaces the
 * note on what differs from bench to bench (for a lab without apparatus).
 */
export function introDrawer(intro: string, differs?: string): string {
  return `<aside class="drawer" id="intro-drawer" hidden>
    <div class="drawer-head"><strong>Introduction</strong><button data-act="intro" aria-label="Close">✕</button></div>
    <div class="handout">${intro}
      <h3>On every bench</h3>
      <ul>
        <li><b>Lab clock.</b> Lab time runs on its own, as in a real lab. The speed buttons (1× to 300×) and the skip buttons let time pass while you wait; ❚❚ pauses it.</li>
        <li><b>Data panel.</b> Your readings, plots and fits. Download the data as CSV to analyse it yourself.</li>
        <li><b>Lab notebook.</b> Writes down everything you do, with the lab time. Add your own notes and download it.</li>
        <li>${differs ?? 'Every bench is a little different: the apparatus and the instruments carry realistic errors, so no two students get the same numbers. Work carefully and estimate your uncertainties.'}</li>
        <li>Your bench is saved in this browser. Close the page and come back later to carry on.</li>
      </ul>
      <h3>Next</h3>
      <p>The <b>Quick start</b> button shows or hides a short list of the first steps under the top bar. The <b>Procedure</b> button has the full step-by-step instructions. You can come back to this introduction at any time with the <b>Introduction</b> button.</p>
    </div>
  </aside>`;
}

/** Open the Introduction the first time this lab is opened in this browser. */
export function openIntroOnFirstVisit(root: HTMLElement, ui: DrawerState, seenKey: string): void {
  if (load<boolean>(seenKey) === true) return;
  save(seenKey, true);
  if (!ui.showIntro) toggleDrawer(root, ui, 'intro');
}
