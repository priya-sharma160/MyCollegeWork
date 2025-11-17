const { addCar, deleteCar, carArray, resetState } = require('./carManager');

beforeEach(() => {
  resetState(); 
});

test('should delete a car by ID and return the deleted car object', () => {
  const car1 = addCar('Toyota', 'Camry', 2020, 'Blue');
  const car2 = addCar('Honda', 'Civic', 2021, 'Red');

  const deleted = deleteCar(car1.id);

  expect(deleted).toEqual(car1);
  expect(carArray).toHaveLength(1);
  expect(carArray[0]).toEqual(car2);
});

test('should return false when trying to delete a car with a non-existing ID', () => {
  addCar('Ford', 'Focus', 2019, 'Black');

  const result = deleteCar(999); 

  expect(result).toBe(false);
  expect(carArray).toHaveLength(1); 
});

test('carArray should update correctly after deletion', () => {
  const car1 = addCar('BMW', 'X5', 2022, 'White');
  const car2 = addCar('Audi', 'Q7', 2023, 'Gray');

  deleteCar(car1.id);

  expect(carArray).toHaveLength(1);
  expect(carArray[0]).toEqual(car2);
});