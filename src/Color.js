import { useState } from "react";

function Color() {
  const [backgroundColor, setBackgroundColor] = useState("white");

  return (
    <div
      style={{
        backgroundColor: backgroundColor,
        height: "100vh",
      }}
    >
      <button onClick={() => setBackgroundColor("red")}>Red</button>
      <button onClick={() => setBackgroundColor("blue")}>Blue</button>
      <button onClick={() => setBackgroundColor("green")}>Green</button>
    </div>
  );
}

export default Color;