import React, { useState } from "react";
import quotesData from "./quotes.json";
import "./App.css";

function App() {
  const [quote, setQuote] = useState(quotesData[0]);

  const fetchNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesData.length);
    setQuote(quotesData[randomIndex]);
  };

  return (
    <div className="App">
      <div className="quote-box">
        <h1>💬 Quote Generator</h1>
        <p className="quote">“{quote.q}”</p>
        <p className="author">— {quote.a || "Unknown"}</p>
        <button onClick={fetchNewQuote}>New Quote 🔁</button>
        <footer>Built by Sai Teja 💻</footer>
      </div>
    </div>
  );
}

export default App;
