// Ball OOP

class Ball {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dirX = random(-5, 5);
    this.dirY = random(-5, 5);
    this.radius = random(20, 50);
    this.colour = {r: random(255), g: random(255), b: random(255)};
  }

  display() {
    push();

    noStroke();
    fill(this.colour.r, this.colour.g, this.colour.b);
    circle(this.x, this.y, this.radius * 2);

    pop();
  }

  move() {
    this.x += this.dirX;
    this.y += this.dirY;

    // phase to other side if not on screen
    let ballRadius = this.radius;
    if (this.x > width + ballRadius) {
      this.x = -ballRadius;
    }
    else if (this.x < -ballRadius) {
      this.x = width + ballRadius;
    }
    if (this.y > height + ballRadius) {
      this.y = -ballRadius;
    }
    else if (this.y < -ballRadius) {
      this.y = height + ballRadius;
    }
  }

  bounceOff(otherBall) {
    let radiusTotal = this.radius + otherBall.radius;
    let distanceApart = dist(this.x, this.y, otherBall.x, otherBall.y);

    if (radiusTotal >= distanceApart) {
      let tempX = this.dirX;
      let tempY = this.dirY;

      this.dirX = otherBall.dirX;
      this.dirY = otherBall.dirY;

      otherBall.dirX = tempX;
      otherBall.dirY = tempY;
    }
  }
}

let ballArray = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  for (let ball of ballArray) {
    ball.display();
    ball.move();
    
    for (let otherBall of ballArray) {
      if (ball !== otherBall) {
        ball.bounceOff(otherBall);
      }
    }
  }
}

function mousePressed() {
  let newBall = new Ball(mouseX, mouseY);
  ballArray.push(newBall);
}