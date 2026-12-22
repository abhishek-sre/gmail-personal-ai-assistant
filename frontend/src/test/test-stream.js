
async function testStream() {
  const response = await fetch(
    "http://localhost:5000/api/stream/test",
          {
          credentials: "include",
          }
  );

  const reader = response.body.getReader();

  while (true) {
    const { done, value } = await reader.read();

    if (done) break;

    console.log(value);
  }
}

testStream();
