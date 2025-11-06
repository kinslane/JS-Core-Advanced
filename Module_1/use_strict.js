"use strict";

function calculateFactorial(number) {
  if (
    typeof number !== "number" ||
    !Number.isFinite(number) ||
    number < 0 ||
    !Number.isInteger(number)
  ) {
    return null;
  }

  let result = 1;
  for (let i = 2; i <= number; i++) {
    result *= i;
  }
  return result;
}


console.log(calculateFactorial(5));
