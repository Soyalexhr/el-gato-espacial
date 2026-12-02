// Localiza puppeteer-core y Google Chrome en Windows, macOS o Linux.
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pp;
try { pp = require('puppeteer-core'); }                          // instalado con "npm install" en la raíz
catch { pp = require('/opt/npm-tools/node_modules/puppeteer-core'); } // respaldo del entorno en la nube
export const puppeteer = pp;

export function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const local = process.env.LOCALAPPDATA || '';
  const candidatos = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    local + '\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  const ok = candidatos.find(p => p && existsSync(p));
  if (!ok) throw new Error('No encontré Chrome. Instálalo o define CHROME_PATH con la ruta a chrome.exe');
  return ok;
}
export const launchOpts = () => ({
  executablePath: chromePath(), headless: true,
  args: process.platform === 'linux' ? ['--no-sandbox', '--disable-gpu'] : ['--disable-gpu'],
});
