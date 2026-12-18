// Random walk em grafo
//
// O mesmo Walker do Exemplo 0.1, mas o "espaço" agora são os nós de um grafo.
// A cada passo ele segue um link de saída ao acaso. Com uma pequena chance
// (RESTART) ele salta para um ponto de partida em vez de seguir um link.
// O número de visitas de cada nó, dividido pelo total, converge para o
// PageRank (restart aleatório) ou para o RWR (restart sempre no mesmo nó).
//
// Teclas:
//   1  restart para um nó aleatório (PageRank)
//   2  restart sempre no Fórum (Random Walk with Restart)
//   3  sem restart
//   +/-  mais/menos passos por frame
//   espaço  pausa      r  zera as visitas

const RESTART = 0.15;

// Nós com posição no canvas. S1, S2 e S3 são páginas de spam.
const NODES = {
  Docs: { x: 300, y: 50 },
  Tutorial: { x: 120, y: 175 },
  Fórum: { x: 480, y: 175 },
  Blog: { x: 300, y: 300 },
  Promo: { x: 520, y: 360 },
  S1: { x: 660, y: 230 },
  S2: { x: 670, y: 310 },
  S3: { x: 660, y: 385 },
};

// Arestas direcionadas: cada página -> páginas para onde ela linka
const LINKS = {
  Docs: ['Tutorial', 'Fórum'],
  Tutorial: ['Docs', 'Fórum'],
  Fórum: ['Docs', 'Blog'],
  Blog: ['Docs', 'Tutorial'],
  Promo: ['Blog'],
  S1: ['Promo'],
  S2: ['Promo'],
  S3: ['Promo'],
};

const NAMES = Object.keys(NODES);
const MODES = ['pagerank', 'rwr', 'sem restart'];

let walker;
let visits = {};
let total = 0;
let mode = 'pagerank';
let stepsPerFrame = 1;
let paused = false;

function setup() {
  createCanvas(960, 440);
  textFont('monospace');
  reset();
}

function reset() {
  for (const n of NAMES) visits[n] = 0;
  total = 0;
  walker = new Walker('Fórum');
}

function draw() {
  background(250);

  if (!paused) {
    for (let i = 0; i < stepsPerFrame; i++) {
      walker.step();
      visits[walker.node]++;
      total++;
    }
  }

  drawEdges();
  drawNodes();
  walker.show();
  drawBars();
  drawHud();
}

class Walker {
  constructor(start) {
    this.node = start;
    this.prev = start;
    this.restarted = false;
  }

  step() {
    this.prev = this.node;
    const links = LINKS[this.node];

    // Restart: em vez de seguir um link, salta para o ponto de partida.
    // Nó sem links de saída também força restart (senão o walker trava).
    const wantsRestart = mode !== 'sem restart' && random(1) < RESTART;
    if (wantsRestart || links.length === 0) {
      this.node = mode === 'rwr' ? 'Fórum' : random(NAMES);
      this.restarted = true;
    } else {
      // Cada link tem a mesma chance: 1 / links.length
      this.node = random(links);
      this.restarted = false;
    }
  }

  show() {
    const p = NODES[this.node];
    const q = NODES[this.prev];

    // Último passo: linha cheia se seguiu um link, tracejada se foi restart
    stroke(220, 60, 50);
    strokeWeight(3);
    if (this.restarted) drawingContext.setLineDash([6, 6]);
    if (this.prev !== this.node) line(q.x, q.y, p.x, p.y);
    drawingContext.setLineDash([]);

    noStroke();
    fill(220, 60, 50);
    circle(p.x, p.y - 28, 14);
  }
}

function drawEdges() {
  for (const from of NAMES) {
    for (const to of LINKS[from]) {
      arrow(NODES[from], NODES[to]);
    }
  }
}

function arrow(a, b) {
  const dir = createVector(b.x - a.x, b.y - a.y);
  const len = dir.mag();
  dir.normalize();

  // Desconta o raio dos nós para a seta não entrar no círculo
  const r = 24;
  const x1 = a.x + dir.x * r;
  const y1 = a.y + dir.y * r;
  const x2 = a.x + dir.x * (len - r);
  const y2 = a.y + dir.y * (len - r);

  stroke(170);
  strokeWeight(1.5);
  line(x1, y1, x2, y2);

  push();
  translate(x2, y2);
  rotate(dir.heading());
  noStroke();
  fill(170);
  triangle(0, 0, -10, -4, -10, 4);
  pop();
}

function drawNodes() {
  const maxShare = max(NAMES.map((n) => share(n)));

  textAlign(CENTER, CENTER);
  textSize(12);
  for (const n of NAMES) {
    const p = NODES[n];
    // Cor do nó proporcional à fração de visitas (mais visitado = mais escuro)
    const t = maxShare > 0 ? share(n) / maxShare : 0;
    const c = lerpColor(color(235, 235, 245), color(70, 60, 200), t);

    stroke(n === walker.node ? color(220, 60, 50) : 120);
    strokeWeight(n === walker.node ? 3 : 1);
    fill(c);
    circle(p.x, p.y, 48);

    noStroke();
    fill(t > 0.55 ? 255 : 30);
    text(n, p.x, p.y);
  }
}

function drawBars() {
  const x0 = 740;
  const y0 = 40;
  const barW = 170;

  noStroke();
  fill(30);
  textSize(12);
  textAlign(LEFT, BASELINE);
  text('fração das visitas', x0, y0 - 14);

  const sorted = [...NAMES].sort((a, b) => share(b) - share(a));
  sorted.forEach((n, i) => {
    const y = y0 + i * 26;
    fill(30);
    textAlign(LEFT, CENTER);
    text(n, x0, y + 8);

    fill(230);
    rect(x0 + 70, y, barW - 70, 16);
    fill(70, 60, 200);
    rect(x0 + 70, y, (barW - 70) * share(n) * 2.5, 16); // escala x2.5 p/ legibilidade

    fill(30);
    textAlign(RIGHT, CENTER);
    text(nf(share(n) * 100, 1, 1) + '%', x0 + barW + 40, y + 8);
  });
}

function drawHud() {
  noStroke();
  fill(30);
  textSize(12);
  textAlign(LEFT, BASELINE);
  const label = {
    pagerank: 'PageRank (restart aleatório)',
    rwr: 'RWR (restart no Fórum)',
    'sem restart': 'sem restart',
  }[mode];
  text(`modo: ${label}${paused ? '  [pausado]' : ''}`, 10, height - 30);
  text(`passos: ${total}   passos/frame: ${stepsPerFrame}`, 10, height - 12);
  textAlign(RIGHT, BASELINE);
  text('1/2/3 modo · +/- velocidade · espaço pausa · r zera', width - 10, height - 12);
}

function share(n) {
  return total > 0 ? visits[n] / total : 0;
}

function keyPressed() {
  if (key === '1' || key === '2' || key === '3') {
    mode = MODES[int(key) - 1];
    reset();
  } else if (key === '+' || key === '=') {
    stepsPerFrame = min(stepsPerFrame * 2, 4096);
  } else if (key === '-') {
    stepsPerFrame = max(stepsPerFrame / 2, 1);
  } else if (key === ' ') {
    paused = !paused;
  } else if (key === 'r') {
    reset();
  }
}
