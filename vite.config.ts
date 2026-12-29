import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `--mode single` inlines everything into one HTML file (used for preview links).
// The normal build is a regular static site suitable for GitHub Pages.
// LAB=<slug> builds a site with only that lab, and STUDENT=1 the student build
// without the Instructor key (see scripts/build-labs.mjs).
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'single' ? [viteSingleFile()] : [],
  define: { __ONLY_LAB__: JSON.stringify(process.env.LAB ?? ''), __STUDENT__: JSON.stringify(process.env.STUDENT === '1') },
  build: { outDir: process.env.OUT_DIR ?? (mode === 'single' ? 'dist-single' : 'dist') },
}));
