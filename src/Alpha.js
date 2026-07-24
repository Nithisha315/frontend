import { useState } from "react";

function Alpha() {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  function handleChange(event) {
    setText(event.target.value);
  }

  function counts() {
    if (text.length < 3) {
      setMessage("Enter more characters");
    } else {
      setMessage("Character count is " + text.length);
    }
  }

  return (
    <>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Enter text"
      />

      <h3>Character Count: {text.length}</h3>

      <button onClick={counts}>Count</button>

      <p>{message}</p>
    </>
  );
}

export default Alpha;