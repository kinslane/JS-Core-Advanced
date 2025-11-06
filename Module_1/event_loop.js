function delayedCall(callback) {
  setTimeout(() => {
    callback();
  }, 2000);
}
delayedCall(() => {
  console.log("Колбэк вызван через 2 секунды");
});
