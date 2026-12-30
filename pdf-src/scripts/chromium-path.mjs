import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

export function findChromiumExecutable() {
  const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
  const msPlaywrightDir = path.join(localAppData, 'ms-playwright');

  const candidates = [];

  if (fs.existsSync(msPlaywrightDir)) {
    const dirs = fs.readdirSync(msPlaywrightDir).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const d of dirs) {
      candidates.push(path.join(msPlaywrightDir, d, 'chrome-win64', 'chrome.exe'));
      candidates.push(path.join(msPlaywrightDir, d, 'chrome-win', 'chrome.exe'));
    }
  }

  candidates.push(
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\BraveSoftware\\Brave-Browser\\Application\\brave.exe'
  );

  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chromium/Chrome/Edge executable found on this machine.');
}
