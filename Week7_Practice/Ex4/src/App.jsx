import { useState } from "react";
import "./App.css"
const CounterControls = ({ onAdd, onReset }) => (
  <div className="flex gap-2">
    <button onClick={onAdd} className="bg-blue-100 p-2">Add +1</button>
    <button onClick={onReset} className="bg-red-100 p-2">Reset</button>
  </div>
);

function App() {
  const [stats, setStats] = useState({ clicks: 0, LastUpdated: "" });

  const updateStates = (newClicks) => {
    const newData = {
      clicks: newClicks,
      LastUpdated: new Date().toLocaleTimeString()
    };

    setStats(newData);
    localStorage.setItem("states", JSON.stringify(newData));
  };

  return (
    <div className="p-10">
      <h3>Clicks: {stats.clicks} | Last: {stats.LastUpdated}</h3>

      <CounterControls
        onAdd={() => updateStates(stats.clicks + 1)}
        
        onReset={() => updateStates(0)}
      />
    </div>
  );
}

export default App;