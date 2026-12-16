// 01-vetores / exemplo-1.1-bola-com-vetores

let x = 100;
let y = 100;

let xSpeed = 2.5;
let ySpeed = 2;

function setup() {
  createCanvas(640, 240);
}

function draw() {
  background(255);

  x = x + xSpeed;
  y = y + ySpeed;

  if (x > width || x < 0) {
    xSpeed = xSpeed * -1;
  }

  if (y > height || y < 0) {
    ySpeed = ySpeed * -1;
  }

  stroke(0);
  fill(127);
  circle(x, y, 48);
}
