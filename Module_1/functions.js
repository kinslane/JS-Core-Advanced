function repeatOperation(operation, intervalMs) {
  const intervalId = setInterval(() => {
    operation();
  }, intervalMs);

  return intervalId;
}

function sayHello() {
  console.log("Привет!!!");
}

const id = repeatOperation(sayHello, 2000);

setTimeout(() => {
  clearInterval(id);
  console.log("Остановлено");
}, 10000);
