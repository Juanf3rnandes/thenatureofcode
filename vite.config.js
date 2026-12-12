import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const root = import.meta.dirname;
const sketchesDir = path.join(root, 'sketches');

// Bibliotecas servidas localmente em /lib/* (sem CDN, funciona offline)
const libs = {
  '/lib/p5.js': 'node_modules/p5/lib/p5.js',
  '/lib/p5.min.js': 'node_modules/p5/lib/p5.min.js',
  '/lib/p5.sound.min.js': 'node_modules/p5/lib/addons/p5.sound.min.js',
  '/lib/matter.min.js': 'node_modules/matter-js/build/matter.min.js',
};

function listSketches() {
  const chapters = [];
  for (const chapter of fs.readdirSync(sketchesDir).sort()) {
    const chapterPath = path.join(sketchesDir, chapter);
    if (!fs.statSync(chapterPath).isDirectory()) continue;
    const sketches = fs
      .readdirSync(chapterPath)
      .filter((s) => fs.existsSync(path.join(chapterPath, s, 'index.html')))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    chapters.push({ chapter, sketches });
  }
  return chapters;
}

function natureOfCode() {
  return {
    name: 'nature-of-code',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url.split('?')[0];
        if (libs[url]) {
          res.setHeader('Content-Type', 'text/javascript');
          return fs.createReadStream(path.join(root, libs[url])).pipe(res);
        }
        if (url === '/__sketches.json') {
          res.setHeader('Content-Type', 'application/json');
          return res.end(JSON.stringify(listSketches()));
        }
        next();
      });
    },
    // Os sketches usam <script> clássico (modo global do p5, igual ao livro),
    // então forçamos recarregar a página a cada arquivo salvo.
    handleHotUpdate({ server }) {
      server.ws.send({ type: 'full-reload' });
      return [];
    },
  };
}

export default defineConfig({
  plugins: [natureOfCode()],
  server: { port: 5173, open: false },
});
