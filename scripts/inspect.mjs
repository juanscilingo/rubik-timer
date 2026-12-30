import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createServer } from 'vite';
import { puzzles } from 'cubing/puzzles';
import { faceletsFromPattern, solvedFacelets } from '../src/cube-state.js';

// Keep browser temporary files inside the project for restricted environments.
const tempRoot = resolve('.tmp');
mkdirSync(tempRoot, { recursive: true });
const tempDir = mkdtempSync(join(tempRoot, 'playwright-'));
process.env.TEMP = tempDir;
process.env.TMP = tempDir;
const { chromium } = await import('playwright');
const output = resolve('artifacts');
mkdirSync(output, { recursive: true });
const server = await createServer({ server: { host: '127.0.0.1', port: 0, strictPort: false } });
let browser;
try {
  await server.listen();
  const address = server.httpServer.address();
  browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(`http://127.0.0.1:${address.port}/`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => {
    const text = document.querySelector('.scramble')?.textContent || '';
    return text && !text.includes('Generating') && !text.includes('Could not');
  }, null, { timeout: 30000 });
  await page.screenshot({ path: join(output, 'timer.png') });
  // Keyboard users must still be able to activate navigation with Space.
  await page.locator('.sidebar').getByRole('button', { name: 'Sessions' }).focus();
  await page.keyboard.press('Space');
  await page.locator('#sessions-view').waitFor();
  await page.getByRole('button', { name: 'Timer' }).focus();
  await page.keyboard.press('Space');
  await page.locator('#timer-view').waitFor();
  if (!(await page.getByRole('button', { name: 'Timer' }).evaluate(button => button === document.activeElement))) throw new Error('Keyboard navigation lost focus');
  // Mouse activation of Timer must not trap the next space-bar timing gesture.
  await page.getByRole('button', { name: 'Timer' }).click();
  await page.keyboard.down('Space');
  await page.locator('.timer.ready').waitFor({ timeout: 2000 });
  await page.keyboard.up('Space');
  await page.locator('.timer.running').waitFor({ timeout: 2000 });
  await page.keyboard.press('Space');
  await page.locator('.timer.idle').waitFor({ timeout: 2000 });
  await page.getByRole('button', { name: '3D Cube' }).click();
  await page.locator('twisty-player').waitFor();
  await page.getByRole('tab',{name:'Algorithms'}).click();
  await page.getByRole('button', { name: 'Play algorithm' }).waitFor({ state: 'visible' });
  await page.waitForFunction(() => !document.querySelector('.algorithm-play')?.disabled, null, { timeout: 30000 });
  // Let the cube's initial fade-in finish before capturing its appearance.
  await page.waitForTimeout(2000);
  await page.screenshot({ path: join(output, 'cube.png') });
  await page.getByRole('button', { name: 'Turn R clockwise' }).click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: join(output, 'cube-turned.png') });
  // Paint a known R turn, check invalid input, and verify the resulting cube state.
  await page.getByRole('button', { name: 'Set cube colors' }).click();
  const editor = page.locator('#cube-view');
  await editor.getByRole('heading', { name: 'Paint your cube.' }).waitFor();
  await editor.locator('.paint-cube canvas').waitFor();
  await page.waitForTimeout(500);
  await page.screenshot({ path: join(output, 'cube-editor.png') });
  // Paint a visible green sticker directly on the 3D cube, then undo it.
  await editor.locator('.color-palette').getByRole('button', { name: /Red/ }).click();
  const canvas = editor.locator('.paint-cube canvas');
  const canvasSize = await canvas.boundingBox();
  await canvas.click({ position: { x: canvasSize.width * 0.27, y: canvasSize.height * 0.39 } });
  await editor.locator('.color-palette').getByRole('button', { name: /Red 10\/9/ }).waitFor();
  await editor.getByRole('button', { name: 'Undo' }).click();
  await editor.locator('.color-palette').getByRole('button', { name: /Red 9\/9/ }).waitFor();
  await editor.locator('summary').click();
  const expected = (await puzzles['3x3x3'].kpuzzle()).defaultPattern().applyAlg('R');
  const target = await faceletsFromPattern(expected);
  const labels = { U:'White', R:'Red', F:'Green', D:'Yellow', L:'Orange', B:'Blue' };
  for (const face of Object.keys(labels)) for (let i=0;i<9;i++) {
    const label=await editor.locator(`.net-${face} .net-sticker`).nth(i).getAttribute('aria-label');
    if (!label.includes(`: ${labels[target[face][i]]}`)) throw new Error(`Editor did not preserve current cube state at ${face}${i}`);
  }
  await editor.locator('.color-palette').getByRole('button', { name: /Red/ }).click();
  await editor.locator('.net-U .net-sticker').nth(0).click();
  await editor.getByRole('button', { name: 'Apply colors' }).click();
  await editor.getByRole('alert').waitFor();
  await editor.getByRole('button', { name: 'Undo' }).click();
  await editor.getByRole('button', { name: 'Apply colors' }).click();
  await editor.getByRole('heading', { name: 'Make a move.' }).waitFor({ timeout: 30000 });
  await page.waitForFunction(async expectedData => {
    const player = document.querySelector('twisty-player');
    if (!player?.experimentalModel?.currentPattern) return false;
    const current = await player.experimentalModel.currentPattern.get();
    return JSON.stringify(current.patternData) === JSON.stringify(expectedData);
  }, expected.patternData, { timeout: 30000 });
  if (errors.length) throw new Error(`Browser errors:\n${errors.join('\n')}`);
  console.log('Browser inspection passed. Screenshots saved to artifacts/timer.png, artifacts/cube.png, and artifacts/cube-turned.png.');
} finally {
  await browser?.close();
  await server.close();
  // Delete only the temporary directory this run created, never its parent.
  if (dirname(tempDir) === tempRoot) {
    try { rmSync(tempDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 }); }
    catch (error) { console.warn('Could not remove inspection temporary files:', error.message); }
  }
}
