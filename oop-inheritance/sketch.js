// Demo for OOP inheritance

class Vehicle {
  constructor(type, name) {
    this.type = type;
    this.name = name;
  }

  getName() {
    return this.name;
  }

  getType() {
    return this.type;
  }
}

class Car extends Vehicle {
  constructor(name) {
    super("Car", name);
  }

  // this would override the Vehicle's getName() function, meaning you
  // would need to use super.getName
  getName() {
    return "This car is called: " + super.getName();
  }
}

let carA;

async function setup() {
  createCanvas(windowWidth, windowHeight);

  carA = new Car("Civic");
  console.log(carA.getName());
}

function draw() {
  background(220);
}
