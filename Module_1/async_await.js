async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Ошибка при загрузке данных:", error.message);
    return null;
  }
}

(async () => {
  const apiUrl = "https://jsonplaceholder.typicode.com/posts/1";
  const result = await fetchData(apiUrl);
  console.log("Полученные данные:", result);
})();
