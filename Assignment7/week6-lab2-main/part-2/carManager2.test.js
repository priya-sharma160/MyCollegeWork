const { addCar, readCars, carArray } = require("./carManager2");

beforeEach(() => {
  readCars().length = 0; // Clear the car array before each test
});

test("readCars() returns an empty array when no cars have been added", () => {
  expect(readCars()).toEqual([]);
});

test("readCars() returns an array of cars after adding a car", () => {
    const car = addCar("Toyota", "Corolla", 2020, "Blue");
  expect(readCars()).toEqual([car]);
});

test("readCars() returns multiple cars after adding several", () => {
    const car1 = addCar("Honda", "Civic", 2019, "Red");
    const car2 = addCar("Ford", "Focus", 2021, "Black");
    const car3 = addCar("Tesla", "Model 3", 2022, "White");
  expect(readCars()).toEqual([car1, car2, car3]);
});