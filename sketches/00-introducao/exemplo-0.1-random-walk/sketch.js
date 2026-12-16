// Exemplo 0.1: Um random walk tradicional

let walker;

function setup() {
  createCanvas(640, 240);
  walker = new Walker();
  background(51);
}

function draw() {
  walker.step();
  walker.show();
}

class Walker {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
  }

  show() {
    stroke(255);
    strokeWeight(2);
    point(this.x, this.y);
  }

  step() {
    //we can choose a  nouniform distribution to make the walker move in a more interesting way
    let r = random(1);

    if (r < 0.4) {
      this.x++; //40% for right, 20% for rest
    } else if (r < 0.6) {
      this.x--;
    } else if (r < 0.8) {
      this.y++;
    } else {
      this.y--;
    }

    // let xstep = random(-1, 1);
    // let ystep = random(-1, 1);

    // this.x += xstep;
    // this.y += ystep;
  }
}
