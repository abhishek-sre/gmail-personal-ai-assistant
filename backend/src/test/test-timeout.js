
async function testTimeout() {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 3000);

  try {
    const response = await fetch(
      "https://httpbin.org/delay/10",
      {
        signal: controller.signal,
      }
    );

    const data = await response.json();
    console.log(data);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request timed out!");
    } else {
      console.error("API Error:", error.message);
    }
  } finally {
    clearTimeout(timeout);
  }
}

testTimeout();
