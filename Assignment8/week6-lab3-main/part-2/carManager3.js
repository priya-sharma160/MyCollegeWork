let carArray = [];

function addCar(make, model, year, color) {
  if (!make || !model || !year || !color) {
    return false;
  }

  const newCar = { id: carArray.length + 1, make, model, year, color };
  carArray.push(newCar);
  return newCar;
}

function readCars() {
  return carArray;
}

// ✅ Define updateCar before exporting it
function updateCar(id, updatedDetails) {
  const car = carArray.find((c) => c.id === id);
  if (!car) return false;

  Object.assign(car, updatedDetails);
  return car;
}

// ✅ Export after all functions are defined
module.exports = { addCar, readCars, updateCar, carArray };