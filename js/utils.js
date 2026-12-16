export function randomNumberArray(quantityReturn, maxNumber) {
  let array = [];

  while (array.length < quantityReturn) {
    let number = Math.floor(Math.random() * maxNumber) + 1;

    const isInList = array.find(num => num === number);

    if (isInList === undefined) {
      array.push(number);
    }
  }

 return array;
}