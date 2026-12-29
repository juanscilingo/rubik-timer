import { defineConfig } from 'vite';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';


// Start the local scanner and its temporary tunnel only when requested.
function phoneScannerLauncher() {
  let child, starting;
  function attach(server) {
      const stop = () => { if (child && !child.killed) { if (child.connected) child.send('shutdown', () => {}); else child.kill(); } child = undefined; starting = undefined; };
      server.httpServer?.once('close', stop);
      // A changed companion must be restarted before the next pairing.
      server.watcher?.on('change', path => { if (resolve(path) === resolve(server.config.root, 'scripts/scan-server.mjs') || resolve(path) === resolve(server.config.root, 'scripts/tunnel-readiness.mjs')) stop(); });
      server.middlewares.use('/__tempo/scan/start', async (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; return res.end(); }
        const addr = req.socket.remoteAddress;
        const local = addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
        let origin;
        try { origin = new URL(req.headers.origin); } catch {}
        if (!local || !origin || !['127.0.0.1','localhost'].includes(origin.hostname) || origin.host !== req.headers.host) { res.statusCode = 403; return res.end(); }
        try {
          if (!starting) starting = new Promise((done, fail) => {
            let settled = false, output = '';
            const spawned = spawn(process.execPath, [resolve(server.config.root, 'scripts/scan-server.mjs')], { cwd: server.config.root, windowsHide: true, stdio: ['ignore','pipe','pipe','ipc'] });
            child = spawned;
            const timer = setTimeout(() => finish(new Error('Scanner startup timed out.')), 90000);
            function finish(error) { if (settled) return; settled = true; clearTimeout(timer); if (error) { stop(); fail(error); } else done(); }
            spawned.stdout.on('data', chunk => { output += chunk.toString(); if (output.includes('Phone scanner tunnel ready')) finish(); });
            spawned.stderr.on('data', chunk => { output += chunk.toString(); });
            spawned.on('error', finish);
            spawned.on('exit', code => { if (!settled) finish(new Error(output.trim() || `Scanner exited (${code}).`)); else if (child === spawned) { child = undefined; starting = undefined; } });
          });
          await starting; res.statusCode = 200; res.setHeader('Content-Type','application/json'); res.end(JSON.stringify({ok:true}));
        } catch (error) { starting = undefined; res.statusCode = 500; res.setHeader('Content-Type','application/json'); res.end(JSON.stringify({error:error.message})); }
      });
  }
  return { name: 'tempo-phone-scanner-launcher', configureServer: attach, configurePreviewServer: attach };
}

export default defineConfig({
  base: './',
  // Browser profiles contain files that Chrome locks on Windows. Never watch them.
  server: { watch: { ignored: ['**/.tmp', '**/.tmp/**', '**/artifacts', '**/artifacts/**', '**/.local-scan', '**/.local-scan/**'] } },
  // Change Vite's dependency cache version when returning to the library renderer.
  plugins: [{ name: 'tempo-default-cube-renderer-v1' }, { name:'tempo-scanner-assets', generateBundle() { for (const name of ['index.html','logo.svg','scanner.js','scanner.css','colors.js','live.js','orientation.js']) this.emitFile({type:'asset',fileName:'scanner/'+name,source:readFileSync(resolve('scanner',name))}); } }, phoneScannerLauncher()],
  optimizeDeps: { exclude: ['cubing'] },
  build: { rollupOptions: { output: { manualChunks(id) {
    if (id.includes('node_modules/cubing/') || id.includes('node_modules/random-uint-below/')) return 'cubing';
  } } } },
});
