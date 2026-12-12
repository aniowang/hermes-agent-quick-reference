import { cpSync, mkdirSync, rmSync } from 'node:fs';

// Dependency-free static build: publish only the website entry point.
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('index.html', 'dist/index.html');
console.log('Built static site: dist/index.html');
