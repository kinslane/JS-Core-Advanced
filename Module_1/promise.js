function asyncOperation(name, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Выполнено: ${name}`);
      resolve(name);
    }, delay);
  });
}

function runSequentialOperations() {
  asyncOperation("Шаг 1", 1000)
    .then(() => asyncOperation("Шаг 2", 1500))
    .then(() => asyncOperation("Шаг 3", 1000))
    .then(() => {
      console.log("Все операции завершены");
    })
    .catch((err) => {
      console.error("Ошибка:", err);
    });
}

runSequentialOperations();
