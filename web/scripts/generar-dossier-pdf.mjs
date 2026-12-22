// Genera un PDF A4 a partir de una página de la web (por defecto, el dossier del coro).
// Uso:  npm run dossier:pdf   → public/dossier-coro-diatessaron.pdf desde /dossier/imprimir
// Compila la web, la sirve en local e imprime la página.
// Requiere Google Chrome instalado en el ordenador.
import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';

const PUERTO = 4329;
const [RUTA = '/dossier/imprimir/', SALIDA = 'public/dossier-coro-diatessaron.pdf'] = process.argv.slice(2);
const URL = `http://localhost:${PUERTO}${RUTA}`;

// --ignore-lock: servidor propio en primer plano, para poder cerrarlo al terminar.
const servidor = spawn('npx', ['astro', 'preview', '--port', String(PUERTO), '--ignore-lock'], { stdio: 'ignore' });

async function esperarServidor(intentos = 40) {
  for (let i = 0; i < intentos; i++) {
    try { if ((await fetch(URL)).ok) return; } catch {}
    await new Promise(r => setTimeout(r, 500));
  }
  throw new Error(`El servidor local no respondió en ${URL}`);
}

let navegador;
try {
  await esperarServidor();
  navegador = await chromium.launch({ channel: 'chrome' });
  const pagina = await navegador.newPage();
  await pagina.goto(URL, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.pdf({ path: SALIDA, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log(`✓ PDF generado en ${SALIDA}`);
} finally {
  await navegador?.close();
  servidor.kill();
}
