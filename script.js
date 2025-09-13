// Interacción con el botón principal
const button = document.getElementById('main-button');
const audio = new Audio('exit-here.mp3');

button.addEventListener('click', () => {
  if (!audio.paused) {
    audio.pause();
    audio.currentTime = 0;
  } else {
    audio.currentTime = 0;
    audio.play();
  }
});

// Partículas p5.js
let cnv;
let particles = [];
const colors = [
  [30, 64, 140, 200],   // azul oscuro
  [140, 30, 30, 200],   // rojo oscuro
  [180, 90, 20, 200]    // naranja oscuro
];

function setup() {
  cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent('p5-background');
  for (let i = 0; i < 250; i++) {
    particles.push(new Particle(random(width), random(height)));
  }
}

function draw() {
  background('#ede2d8');
  for (let p of particles) {
    p.update();
    p.show();
    p.reactToMouse(mouseX, mouseY);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = random(8, 22);
    let c = random(colors);
    this.baseColor = color(...c);
    this.vx = random(-0.7, 0.7);
    this.vy = random(-0.7, 0.7);
    this.shape = random(['square', 'triangle']);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  show() {
    noStroke();
    fill(this.baseColor);
    if (this.shape === 'square') {
      rectMode(CENTER);
      rect(this.x, this.y, this.r, this.r);
    } else if (this.shape === 'triangle') {
      push();
      translate(this.x, this.y);
      rotate(radians(frameCount % 360));
      triangle(
        -this.r / 2, this.r / 2,
        0, -this.r / 2,
        this.r / 2, this.r / 2
      );
      pop();
    }
  }

  reactToMouse(mx, my) {
    let d = dist(this.x, this.y, mx, my);
    if (d < 80) {
      let angle = atan2(this.y - my, this.x - mx);
      this.x += cos(angle) * 2;
      this.y += sin(angle) * 2;
      fill(255, 255, 255, 200);
      if (this.shape === 'square') {
        rectMode(CENTER);
        rect(this.x, this.y, this.r * 1.3, this.r * 1.3);
      } else if (this.shape === 'triangle') {
        push();
        translate(this.x, this.y);
        rotate(radians(frameCount % 360));
        triangle(
          -this.r * 0.65, this.r * 0.65,
          0, -this.r * 0.65,
          this.r * 0.65, this.r * 0.65
        );
        pop();
      }
      // Ya no se multiplican partículas aquí
    }
  }
}
