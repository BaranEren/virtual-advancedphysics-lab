// Shapes shared by every lab: the notebook and the Instructor key.

/** One line of the lab notebook, at a lab-clock time (s). */
export interface LogEntry {
  clock: number;
  text: string;
}

/** One table of the Instructor key. */
export interface KeySection {
  section: string;
  rows: [string, string][];
}
