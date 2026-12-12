// Cria um sketch novo a partir de template/
//   npm run new -- 01-vetores exemplo-1.2-bola
//   npm run new -- 06-bibliotecas-de-fisica exemplo-6.1 --matter
// Flags: --matter  --toxi  --ml5  --sound
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const [chapterArg, name] = args.filter((a) => !a.startsWith('--'));

if (!chapterArg || !name) {
  console.error(
    'Uso: npm run new -- <capitulo> <nome-do-sketch> [--matter] [--toxi] [--ml5] [--sound]',
  );
  console.error('Ex.: npm run new -- 01 exemplo-1.2');
  process.exit(1);
}

// Aceita "01" ou "1" como atalho para "01-vetores"
const sketchesDir = path.join(root, 'sketches');
const prefix = /^\d+$/.test(chapterArg) ? chapterArg.padStart(2, '0') + '-' : null;
const chapter = prefix
  ? (fs.readdirSync(sketchesDir).find((d) => d.startsWith(prefix)) ?? chapterArg)
  : chapterArg;

const dest = path.join(sketchesDir, chapter, name);
if (fs.existsSync(dest)) {
  console.error(`Já existe: ${path.relative(root, dest)}`);
  process.exit(1);
}

const libTags = {
  '--sound': '<script src="/lib/p5.sound.min.js"></script>',
  '--matter': '<script src="/lib/matter.min.js"></script>',
  '--toxi':
    '<script src="https://cdn.jsdelivr.net/gh/hapticdata/toxiclibsjs@0.3.2/build/toxiclibs.js"></script>',
  '--ml5': '<script src="https://unpkg.com/ml5@1/dist/ml5.min.js"></script>',
};
const libs = [...flags]
  .filter((f) => libTags[f])
  .map((f) => '    ' + libTags[f])
  .join('\n');

const fill = (s) => s.replaceAll('{{TITLE}}', `${chapter} / ${name}`).replace('{{LIBS}}', libs);

fs.mkdirSync(dest, { recursive: true });
for (const file of ['index.html', 'sketch.js']) {
  const src = fs.readFileSync(path.join(root, 'template', file), 'utf8');
  fs.writeFileSync(path.join(dest, file), fill(src).replace(/\n\n+(\s*<\/head>)/, '\n$1'));
}

console.log(`Criado: ${path.relative(root, dest)}/`);
console.log(`Abra:   http://localhost:5173/sketches/${chapter}/${name}/`);
