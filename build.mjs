// Sudeda src/ failus į vieną index.html, kuris veikia be interneto.
import { readFileSync, writeFileSync } from 'node:fs';
const r = f => readFileSync(new URL('src/' + f, import.meta.url), 'utf8');
export const engine = () => ['engine-math.js', 'engine-chance.js', 'engine-text.js'].map(r).join('\n');
export const page = () => r('page.html').replace('/*STYLE*/', () => r('style.css')).replace('/*ENGINE*/', () => engine()).replace('/*UI*/', () => r('ui.js'));
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split(/[\\/]/).pop())) { writeFileSync(new URL('index.html', import.meta.url), page()); console.log('index.html paruoštas'); }
