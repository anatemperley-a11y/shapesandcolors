let balls = [];
let cols = 4;
let rows = 4;
let size = 200;

function setup() {
  let cnv = createCanvas(cols * size, rows * size);
  cnv.parent("contenedor");

  colorMode(HSB, 1);
  noStroke();

  balls = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let mode = (r + c) % 3;
      balls.push(new Ball(c * size, r * size, size, mode));
    }
  }
}

function draw() {
  background(1);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {

      let x = c * size;
      let y = r * size;

      let h = (r * cols + c) * 0.08 % 1;

      noStroke();
      fill(h, 0.1, 1);
      rect(x, y, size, size);

      stroke(0, 0, 0.85);
      strokeWeight(5);
      noFill();
      rect(x, y, size, size);
    }
  }

  for (let b of balls) {
    b.update();
    b.display();
  }
}

class Ball {
  constructor(x, y, s, mode) {
    this.boxX = x;
    this.boxY = y;
    this.size = s;
    this.mode = mode;
    
    this.baseRadius  = 80;
    this.radius = this.baseRadius;

    this.x = x + s / 2;
    this.y = y + s / 2;

    this.vx = random(-2, 2);
    this.vy = random(-2, 2);

    this.angle = random(TWO_PI);
    this.hue = random(1);

    this.particles = [];
    this.maxParticles = 60;

    
  }

  update() {
    let inside =
    mouseX > this.boxX && 
    mouseX < this.boxX + this.size &&
    mouseY > this.boxY &&
    mouseY < this.boxY + this.size;

    this.hover = inside;
    this.hue += 0.004;
    if (this.hue > 1) this.hue = 0;
    if (this.hover){
      this.radius += (this.baseRadius * 1.2 - this.radius) * 0.1;
    } 
    else{
      this.radius += (this.baseRadius - this.radius) *  0.1;
    }

    let left = this.boxX + this.radius;
    let right = this.boxX + this.size - this.radius;
    let top = this.boxY + this.radius;
    let bottom = this.boxY + this.size - this.radius;

    if (this.mode === 0) {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < left || this.x > right) this.vx *= -1;
      if (this.y < top || this.y > bottom) this.vy *= -1;

      this.x = constrain(this.x, left, right);
      this.y = constrain(this.y, top, bottom);

    } 
    else if (this.mode === 1) {
      this.x += this.vx;

      if (this.x < left || this.x > right) this.vx *= -1;
      this.x = constrain(this.x, left, right);

    } 
    else if (this.mode === 2) {
      this.angle += 0.03;

      let r = this.size / 3;
      this.x = this.boxX + this.size / 2 + cos(this.angle) * r;
      this.y = this.boxY + this.size / 2 + sin(this.angle) * r;
    }

    for (let i = 0; i < 2; i++) {
      this.particles.push({
        x: this.x,
        y: this.y,
        size: random(60, 80),
        life: 1,
        hue: this.hue + random(-0.02, 0.02)
      });
    }

    for (let p of this.particles) {
      p.life -= 0.035;
      p.size += 0.2;
    }

    this.particles = this.particles.filter(p => p.life > 0);

    if (this.particles.length > this.maxParticles) {
      this.particles.splice(0, this.particles.length - this.maxParticles);
    }
  }

  display() {
    noStroke();


    for (let p of this.particles) {
      let h = (p.hue + 1) % 1;
      fill(h, 0.35, 1, p.life * 0.25);
      ellipse(p.x, p.y, p.size);
    }


    for (let i = 0; i < 5; i++) {
      let alpha = map(i, 0, 5, 0.25, 0);
      let h = this.hover
      ? (this.hue +  0.3 + i *0.02) %1
      : (this.hue + i *0.02)%1;

      fill(h, 0.4, 1, alpha);
      ellipse(this.x, this.y, this.radius + i * 8);
    }
  }
}
