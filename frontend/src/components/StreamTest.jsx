import { useState } from "react";

function StreamTest() {
  const [responseText, setResponseText] = useState("");

  async function handleStream() {
    setResponseText("");

    const response = await fetch(
      "http://localhost:5000/api/stream/test",
      {
      credentials: "include",
      }
    );

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      const text = decoder.decode(value, {
        stream: true,
      });

      console.log(text);
      setResponseText((prev) => prev + text);
    }
  }

  return (
    <div>
      <button onClick={handleStream}>
        Start Streaming
      </button>

      <p>{responseText}</p>
    </div>
  );
}

export default StreamTest;