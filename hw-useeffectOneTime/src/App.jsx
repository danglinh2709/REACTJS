import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetch("./quoteData.json")
      .then((res) => res.json())
      .then((quotes) => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
      });
  }, [count]);
  return (
    <>
      <div
        style={{
          padding: 100,
          backgroundColor: "#977fc1ff",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h2>Random Quote</h2>
        {quote.q && (
          <div>
            <p>
              <strong>Q:</strong> {quote.q}
            </p>
            <p>
              <strong>A:</strong> {quote.a}
            </p>
            <p>
              <strong>C:</strong> {quote.c}
            </p>
            <p>
              <strong>H:</strong> {quote.h}
            </p>
          </div>
        )}
        <button onClick={() => setCount(count + 1)}>New Quote</button>
        <p>Change count lan thu {count}</p>
      </div>
    </>
  );
}

export default App;
