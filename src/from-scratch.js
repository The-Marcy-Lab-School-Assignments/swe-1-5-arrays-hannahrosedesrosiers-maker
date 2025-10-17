const addToFrontOrBack = (arr, value,  isFront) => {
if (isFront) {
  arr.unshift(value)
} else {
  arr.push(value)
}
};

const reverseString = (str) => {
  return str.split("").reverse().join("")
};

const newArrayFullOf = (value, numOfValue) => {
  return new Array(numOfValue).fill(value)
};

const insertIntoMiddle = (arr, value) => {
  const middle = Math.floor(arr.length / 2)
  arr.splice(middle, 0, value)
};

const deleteFromMiddle = (arr) => {
   const midle = Math.floor(arr.length / 2)
  arr.splice(midle, 1)
};

const isRightIndex = (arr, value, index) => {
  return arr[index] === value
};

const roundAllNumsDown = (arr) => {
  return arr.map(num => Math.floor(num))
};

const getAllYCoordinates = (arrOfCoords) => {
  return arrOfCoords.map(coord => coord[1])
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
