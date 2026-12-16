// 00-introducao / exemplo-0.3-nonuniform-distribuition

function setup() {
  createCanvas(640, 240);
}

function draw() {
  background(255);

  let stuff = [1, 1, 2, 3, 3];

  let value = random(stuff);

  print(value);
}
