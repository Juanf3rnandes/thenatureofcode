// Exemplo 0.1: Um random walk tradicional

let walker;

//let position = createVector();
//let velocity = createVector();

function setup() {
  createCanvas(640, 240);
  walker = new Walker();
  background(51);
}

function draw() {
  walker.update();
  walker.show();
}

class Walker {
  constructor() {
    this.pos = createVector(width / 2, height / 2);
  }

  show() {
    stroke(255);
    strokeWeight(2);
    point(this.pos.x, this.pos.y);
  }

  update() {
    let stepVector = p5.Vector.random2D();

    // Scale the step vector to put some giddyup in that step!
    // Larger number = bigger step.
    stepVector.mult(2);

    // Add the random step vector to the walker's pos.
    this.pos.add(stepVector);

    // Keep this walker inside the park!
    this.pos.x = constrain(this.pos.x, 0, width - 1);
    this.pos.y = constrain(this.pos.y, 0, height - 1);
  }

  step() {
    //we can choose a non-uniform distribution to make the walker move in a more interesting way
    let r = random(1);

    if (r < 0.4) {
      this.x++; //40% for right, 20% for the rest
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
