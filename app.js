// ---------- Observer Pattern ----------
class Rider {
  update(message) {
    const box = document.getElementById("notificationBox");
    const msg = document.createElement("p");
    msg.textContent = message;
    box.appendChild(msg);
  }
}

class Driver {
  constructor() {
    this.observers = [];
  }

  attach(observer) {
    this.observers.push(observer);
  }

  detach(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notify(message) {
    this.observers.forEach(obs => obs.update(message));
  }

  acceptRide() {
    this.notify("Driver accepted the ride!");
  }

  cancelRide() {
    this.notify("Driver cancelled the ride!");
  }
}

// ---------- Strategy Pattern ----------
class FareStrategy {
  calculate(distance) {
    return distance * 10; // base
  }
}

class NormalFare extends FareStrategy {
  calculate(distance) {
    return distance * 10;
  }
}

class SurgePricing extends FareStrategy {
  calculate(distance) {
    return distance * 15;
  }
}

class DiscountFare extends FareStrategy {
  calculate(distance) {
    return distance * 7;
  }
}

class FareCalculator {
  setStrategy(strategy) {
    this.strategy = strategy;
  }
  calculate(distance) {
    return this.strategy.calculate(distance);
  }
}

// ---------- Command Pattern ----------
class Command {
  execute() {}
}

class BookRideCommand extends Command {
  execute() {
    return "Ride booked successfully!";
  }
}

class CancelRideCommand extends Command {
  execute() {
    return "Ride cancelled.";
  }
}

class RateRideCommand extends Command {
  execute() {
    return "Ride rated 5 stars!";
  }
}

class RideInvoker {
  constructor() {
    this.history = [];
  }
  executeCommand(command) {
    const result = command.execute();
    this.history.push(result);
    this.updateHistoryUI(result);
  }
  updateHistoryUI(result) {
    const li = document.createElement("li");
    li.textContent = result;
    document.getElementById("commandHistory").appendChild(li);
  }
}

// ---------- App Setup ----------
const rider = new Rider();
const driver = new Driver();
driver.attach(rider);
const invoker = new RideInvoker();
const fareCalc = new FareCalculator();

document.getElementById("bookRideBtn").addEventListener("click", () => {
  invoker.executeCommand(new BookRideCommand());
  driver.acceptRide();
});

document.getElementById("cancelRideBtn").addEventListener("click", () => {
  invoker.executeCommand(new CancelRideCommand());
  driver.cancelRide();
});

document.getElementById("rateRideBtn").addEventListener("click", () => {
  invoker.executeCommand(new RateRideCommand());
});

document.getElementById("calcFareBtn").addEventListener("click", () => {
  const type = document.getElementById("fareSelect").value;
  let strategy;
  switch (type) {
    case "surge": strategy = new SurgePricing(); break;
    case "discount": strategy = new DiscountFare(); break;
    default: strategy = new NormalFare();
  }
  fareCalc.setStrategy(strategy);
  const fare = fareCalc.calculate(10); // Example: 10km
  document.getElementById("fareOutput").textContent = `Fare: ₹${fare}`;
});
