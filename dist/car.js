class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
const myCar = new Car("Renault", "Clio", 2022);
const Voiture = new Car("vw", "golf", 2026);
myCar.start();
Voiture.start();
export {};
//# sourceMappingURL=car.js.map