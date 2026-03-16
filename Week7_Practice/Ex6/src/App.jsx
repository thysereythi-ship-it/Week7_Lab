import { useState } from "react";
import "./App.css"
function App() {
  
  const [isRaining, setIsRaining] = useState(false);
  const handleSunny = () => {
    setIsRaining(false);
  };
  const handleRain = () => {
    setIsRaining(true);
  };

  const weatherClass = isRaining ? "rainy" : "sunny";
  const title = isRaining ? "RAIN TIME!" : "SUN TIME!";

  return (
    <main className={weatherClass}>
      <h1>{title}</h1>

      <button onClick={handleSunny}>Sunny Time</button>
      <button onClick={handleRain}>Rain Time</button>
    </main>
  );
}

export default App;