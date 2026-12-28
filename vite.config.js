import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const TUNING = new URL('./src/tuning.json', import.meta.url);

// Dev only: adds the slider panel to the page and saves each slider to src/tuning.json.
const tuningPanel = {
  name: 'tuning-panel',
  apply: 'serve',
  transformIndexHtml() {
    if (!existsSync(TUNING)) return [];
    return [{ tag: 'script', attrs: { type: 'module', src: '/tools/tuning-panel.ts' }, injectTo: 'body' }];
  },
  configureServer(server) {
    server.middlewares.use('/__tune', (req, res) => {
      let body = '';
      req.on('data', (part) => (body += part));
      req.on('end', () => {
        try {
          const { group, name, value } = JSON.parse(body);
          const all = JSON.parse(readFileSync(TUNING, 'utf8'));
          if (!Array.isArray(all[group]?.[name]) || !Number.isFinite(value)) throw new Error('unknown slider');
          all[group][name][0] = value;
          // One slider per line, so changes are easy to read in git.
          const text = JSON.stringify(all, null, 2).replace(/\[\s+([^\]]+?)\s+\]/g, (_, v) => `[${v.replace(/\s+/g, ' ')}]`);
          writeFileSync(TUNING, text + '\n');
          res.end('ok');
        } catch (error) {
          res.statusCode = 400;
          res.end(String(error));
        }
      });
    });
  },
  // The page already has the new value, so don't reload it mid-drive.
  handleHotUpdate({ file }) {
    if (file.endsWith('/src/tuning.json')) return [];
  },
};

export default defineConfig({
  plugins: [viteSingleFile(), tuningPanel],
});
