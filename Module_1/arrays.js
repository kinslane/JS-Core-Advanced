function increaseByTenPercent(numbers) {
  if (!Array.isArray(numbers)) {
    return [];
  }
  return numbers.map(function (value) {
    if (typeof value === "number") {
      return value * 1.1;
    }
    return value;
  });
}

console.log(increaseByTenPercent([1,2,3,4,5,6,7,8,9,10]));



