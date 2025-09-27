let size = 0;
let popping = false;

function setup() {
  createCanvas(500, 500);
  textAlign(CENTER, CENTER);
}

function draw() {
  background(220);

  if (popping) {
    size += 5;
    if (size > 80) {
      popping = false; // stop after it reaches max
    }
  }

  textSize(size);
  fill(0);
  text("💥💥💥", width / 2, height / 2);
  
}

function mousePressed() {
  size = 10; // reset size
  popping = true; // start pop animation
}