const {
  addCar,
  readCars,
  carArray,
  updateCar,
} = require("./carManager3");

beforeEach(() => {
  carArray.length = 0; // Clear array before each test
});

test("addCar() should add a car and return the new car object", () => {
  const car = addCar("Toyota", "Camry", 2018, "Blue");

  expect(car).toEqual({
    id: 1,
    make: "Toyota",
    model: "Camry",
    year: 2018,
    color: "Blue",
  });

  expect(carArray).toHaveLength(1);
});

test("addCar() should return false if any parameter is missing", () => {
  expect(addCar("Toyota", "Camry", 2018)).toBe(false);
  expect(addCar()).toBe(false);
});

test("readCars() should return an empty array if no cars have been added", () => {
  expect(readCars()).toHaveLength(0);
});

test("readCars() should return array with one car after addCar()", () => {
  addCar("Toyota", "Camry", 2018, "Blue");

  const allCars = readCars();

  expect(allCars).toHaveLength(1);
  expect(allCars[0].id).toBe(1);
  expect(allCars[0]).toEqual({
    id: 1,
    make: "Toyota",
    model: "Camry",
    year: 2018,
    color: "Blue",
  });
});

test("readCars() should return multiple cars after adding multiple", () => {
  addCar("Toyota", "Camry", 2018, "Blue");
  addCar("Honda", "Civic", 2020, "Red");

  expect(readCars()).toHaveLength(2);
});

test("updateCar() should update car details", () => {
  addCar("Toyota", "Camry", 2018, "Blue");

  const updatedCar = updateCar(1, { color: "Black", year: 2019 });

  expect(updatedCar).toEqual({
    id: 1,
    make: "Toyota",
    model: "Camry",
    year: 2019,
    color: "Black",
  });

  expect(carArray[0]).toEqual(updatedCar);
});

test("updateCar() should return false if car ID does not exist", () => {
  expect(updateCar(999, { color: "Green" })).toBe(false);
});