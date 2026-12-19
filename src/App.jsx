
import React, { useState } from "react";

function App() {
  const [bgColor, setBgColor] = useState("White, Yellow, Blue, Green, Red");
  const [textColor, setTextColor] = useState("Black, White, Yellow, Blue Green, Red");

  const handleBgColorChange = (event) => {
    setBgColor(event.target.value);
  };

  const handleTextColorChange = (event) => {
    setTextColor(event.target.value);
  };

  return (
    <div
       style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight: "100vh",
        padding: "30px"
      }}
>
      <h1>Background Changer</h1>

      <p>Choose your background colour:</p>

      <select value={bgColor} onChange={handleBgColorChange}>
        <option value="white">White</option>
        <option value="yellow">Yellow</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="red">Red</option>
      </select>

      <p>Choose your text colour:</p>

      <select value={textColor} onChange={handleTextColorChange}>
        <option value="black">Black</option>
        <option value="white">White</option>
        <option value="yellow">Yellow</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
        <option value="red">Red</option>
      </select>

      <h2>Change colours!</h2>
    </div>
  );
}

export default App;
