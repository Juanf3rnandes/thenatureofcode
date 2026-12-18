// 00-introducao / exemplo-0.3-nonuniform-distribuition
//
// Mesma ideia do Exemplo 0.2 (contar quantas vezes cada resultado sai),
// mas agora os "resultados" são as 4 direções do walker do Exemplo 0.1,
// que tende para a direita:
//
//   direita 40%  |  esquerda 20%  |  baixo 20%  |  cima 20%
//
// Em cima: o walker andando. Embaixo: o gráfico de quantas vezes cada
// direção foi sorteada. A linha tracejada é o valor esperado (prob × total).

// Probabilidade de cada direção (precisa somar 1)
const DIRECOES = [
  { nome: 'direita', prob: 0.4, dx: 1, dy: 0 },
  { nome: 'esquerda', prob: 0.2, dx: -1, dy: 0 },
  { nome: 'baixo', prob: 0.2, dx: 0, dy: 1 },
  { nome: 'cima', prob: 0.2, dx: 0, dy: -1 },
];

const ALTURA_WALK = 240; // área do walker (em cima)
const PASSOS_POR_FRAME = 10;

let walker;
let contagens = [];
let total = 0;
let trilha; // camada separada para o rastro não ser apagado pelo background

function setup() {
  createCanvas(640, 480);
  trilha = createGraphics(width, ALTURA_WALK);
  trilha.background(51);
  walker = new Walker();
  for (let i = 0; i < DIRECOES.length; i++) contagens[i] = 0;
}

function draw() {
  background(255);

  for (let i = 0; i < PASSOS_POR_FRAME; i++) {
    let escolha = walker.step();
    contagens[escolha]++;
    total++;
    walker.show();
  }

  image(trilha, 0, 0);
  desenharGrafico();
}

class Walker {
  constructor() {
    this.x = width / 2;
    this.y = ALTURA_WALK / 2;
  }

  // Sorteia uma direção e retorna o índice dela (para o gráfico contar)
  step() {
    let r = random(1);

    // Soma as probabilidades até passar de r:
    // r < 0.4 -> direita, r < 0.6 -> esquerda, r < 0.8 -> baixo, senão cima
    let acumulado = 0;
    let escolha = DIRECOES.length - 1;
    for (let i = 0; i < DIRECOES.length; i++) {
      acumulado += DIRECOES[i].prob;
      if (r < acumulado) {
        escolha = i;
        break;
      }
    }

    this.x += DIRECOES[escolha].dx;
    this.y += DIRECOES[escolha].dy;

    // Como ele tende a ir para a direita, faz "wrap" nas bordas
    if (this.x >= width) this.x = 0;
    if (this.x < 0) this.x = width - 1;
    if (this.y >= ALTURA_WALK) this.y = 0;
    if (this.y < 0) this.y = ALTURA_WALK - 1;

    return escolha;
  }

  show() {
    trilha.stroke(255, 60);
    trilha.strokeWeight(1);
    trilha.point(this.x, this.y);
  }
}

function desenharGrafico() {
  const topo = ALTURA_WALK + 30;
  const base = height - 30;
  const alturaMax = base - topo;
  const w = width / DIRECOES.length;

  // Escala: a maior contagem (ou o maior esperado) ocupa a altura toda
  const maior = max(max(contagens), total * 0.4, 1);

  textAlign(CENTER, BASELINE);
  textSize(12);

  for (let i = 0; i < DIRECOES.length; i++) {
    const d = DIRECOES[i];
    const h = map(contagens[i], 0, maior, 0, alturaMax);
    const x = i * w;

    // Barra com a contagem real
    stroke(0);
    fill(d.nome === 'direita' ? color(220, 60, 50) : 127);
    rect(x + 10, base - h, w - 20, h);

    // Linha tracejada com o valor esperado: prob × total
    const hEsperado = map(d.prob * total, 0, maior, 0, alturaMax);
    stroke(0);
    strokeWeight(2);
    drawingContext.setLineDash([5, 5]);
    line(x + 5, base - hEsperado, x + w - 5, base - hEsperado);
    drawingContext.setLineDash([]);
    strokeWeight(1);

    // Rótulos
    noStroke();
    fill(30);
    const pct = total > 0 ? (contagens[i] / total) * 100 : 0;
    text(`${d.nome} (${d.prob * 100}%)`, x + w / 2, base + 16);
    text(`${nf(pct, 1, 1)}%`, x + w / 2, base - h - 6);
  }

  noStroke();
  fill(30);
  textAlign(LEFT, BASELINE);
  text(`passos: ${total}`, 10, topo - 10);
}
