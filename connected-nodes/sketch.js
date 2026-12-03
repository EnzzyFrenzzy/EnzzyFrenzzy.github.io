// Connected Nodes
// an OOP demo

class MovingPoint {
  #deltaTime = 1/60;
  #reach = 200;
  #speed = 5;
  #timeX;
  #timeY;
  
  #minRadius = 15;
  #maxRadius = 40;
  #radius = this.#minRadius;

  constructor(x, y) {
    this.x = x;
    this.y = y;

    this.#timeX = random(1000);
    this.#timeY = random(1000); 
    this.colour = color(random(255), random(255), random(255));
  }

  display() {
    push();

    noStroke();
    fill(this.colour);
    circle(this.x, this.y, this.#radius * 2);

    pop();
  }

  #move() {
    let directionX = noise(this.#timeX);
    let directionY = noise(this.#timeY);
    let speed = this.#speed

    let additionalX = map(directionX, 0, 1, -speed, speed);
    let additionalY = map(directionY, 0, 1, -speed, speed);
    
    let deltaTime = this.#deltaTime;
    this.#timeX += deltaTime;
    this.#timeY += deltaTime;

    this.x += additionalX;
    this.y += additionalY;
  }
  // phase to other side if not on screen
  #wrapAroundScreen() {
    let radius = this.#radius;

    let postBoundsX = this.x > width + radius;
    let postBoundsY = this.y > height + radius;
    let preBoundsX = this.x < -radius;
    let preBoundsY = this.y < -radius;

    if (postBoundsX) {
      this.x = -radius;
    }
    else if (preBoundsX) {
      this.x = width + radius;
    }
    if (postBoundsY) {
      this.y = -radius;
    }
    else if (preBoundsY) {
      this.y = height + radius;
    }
  }
  #connectToOtherNodes(otherNodesArray) {
    for (let otherNode of otherNodesArray) {
      if (this !== otherNode) {
        let x1 = this.x;
        let y1 = this.y;
        let x2 = otherNode.x;
        let y2 = otherNode.y;

        let distanceApart = dist(x1, y1, x2, y2);
        let nodesAreCloseTogether = (distanceApart < this.#reach);
        if (nodesAreCloseTogether) {
          push();

          stroke(this.colour);
          line(x1, y1, x2, y2);

          pop();
        }
      }
    }
  }
  #adjustSizeBasedOnMousePosition() {
    let x1 = this.x;
    let y1 = this.y;
    let x2 = mouseX;
    let y2 = mouseY;

    let distanceFromMouse = dist(x1, y1, x2, y2);
    let mouseIsNearby = (distanceFromMouse < this.#reach);
    if (mouseIsNearby) {
      let newSize = map(distanceFromMouse, 0, this.#reach, this.#maxRadius, this.#minRadius);
      this.#radius = newSize;
    }
    else {
      this.#radius = this.#minRadius;
    }
  }

  update() {
    this.#move();
    this.#wrapAroundScreen();
    this.#connectToOtherNodes(nodes);
    this.#adjustSizeBasedOnMousePosition()
  }
}

let nodes = [];

async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(175);

  //draw the connecting lines, and update the data of each node
  for (let node of nodes) {
    node.update();
  }

  // have the circles display above all lines
  for (let node of nodes) {
    node.display();
  }
  
}

function mousePressed() {
  let newNode = new MovingPoint(mouseX, mouseY)

  nodes.push(newNode);
}