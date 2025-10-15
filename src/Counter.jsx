import React, { useState, useEffect } from "react";

function AutoCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{height: "100" }}
    >
      <div
        style={{
          backgroundColor: "#fff", padding: "40px 60px", textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "28px", color: "#000000ff", marginBottom: "20px" }}>
          Automatic Counter
        </h1>
        <h2 style={{ fontSize: "64px", color: "#000000ff", margin: "10px 0 30px" }}>
          {count}
        </h2>
        <button
          style={{
            backgroundColor:"black",
            color: "#fff",
            border: "none",
            padding: "12px 30px",
            fontSize: "16px",
            borderRadius: "30px",
          }}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default AutoCounter;
