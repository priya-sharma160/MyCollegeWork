let carArray = [];
let nextId = 1;

function resetState() {
  carArray.length = 0;
  nextId = 1;
}

function addCar(make, model, year, color) {
  if (typeof make !== "string" || typeof model !== "string" || typeof color !== "string") return false;
  if (typeof year !== "number" || year <= 0) return false;
  if (!make || !model || !year || !color) return false;

  const newCar = { id: nextId++, make, model, year, color };
  carArray.push(newCar);
  return newCar;
}

function deleteCar(id) {
  const index = carArray.findIndex(car => car.id === id);
  if (index === -1) return false;
  
  const deletedCar = carArray.splice(index, 1)[0];
  return deletedCar;
}

module.exports = { addCar, deleteCar, carArray, resetState };