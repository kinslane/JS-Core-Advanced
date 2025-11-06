function validateInteger(value) {
  if (!Number.isInteger(value)) {
    throw new Error(`Неправильный ввод: ${value} не является целым числом.`);
  }

  console.log(`Целое число: ${value}`);
}

validateInteger(1)