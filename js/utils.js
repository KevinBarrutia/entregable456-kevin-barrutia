export function randomNumberArray(quantityReturn, maxNumber) {
  let array = [];

  while (array.length < quantityReturn) {
    let number = Math.floor(Math.random() * maxNumber) + 1;

    const isInList = array.find((num) => num === number);

    if (isInList === undefined) {
      array.push(number);
    }
  }

  return array;
}

export function categoryToImageName(category) {
  return category === "dishes"
    ? "comida"
    : category === "desserts"
      ? "postre"
      : "bebida";
}

export function imageToCategory(imageName) {
  return imageName === "comida"
    ? "dishes"
    : imageName === "postre"
      ? "desserts"
      : "drinks";
}
