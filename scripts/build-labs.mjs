// Builds the offline single-file pages into dist-labs/, each in two builds,
// as in the other Eren Academic repos: the student build (no Instructor key;
// STUDENT=1) and the instructor build (the key, which opens a student's bench
// by its number or from their bench file). One file per lab with only that
// lab (physics_adv_labN_<topic>_student.html and ..._instructor.html, with N
// its number in the series), plus the main page of the series with every lab
// (physics_adv_main_student.html and ..._instructor.html). No other series'
// files start with physics_adv_ (docs/LAB_TEMPLATE.md, "Names and keys");
// eren_academic_main is kept for the Eren Academic main page that links to
// every lab series.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';

const FILES = [
  ['', 'physics_adv_main'],
];

const BUILDS = [
  ['student', '1'],
  ['instructor', ''],
];

rmSync('dist-labs', { recursive: true, force: true });
mkdirSync('dist-labs');
for (const [lab, name] of FILES) {
  for (const [build, student] of BUILDS) {
    execFileSync('npx', ['vite', 'build', '--mode', 'single', '--logLevel', 'warn'], {
      stdio: 'inherit',
      env: { ...process.env, LAB: lab, STUDENT: student, OUT_DIR: 'dist-labs/tmp' },
    });
    copyFileSync('dist-labs/tmp/index.html', `dist-labs/${name}_${build}.html`);
    console.log(`dist-labs/${name}_${build}.html`);
  }
}
rmSync('dist-labs/tmp', { recursive: true, force: true });
