import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("");

  const handleKeyUp = (e) => {
    console.log("Key pressed:", e.target.value);
    setText(e.target.value);
  };

  return (
    <div className="wrapper">
      <div className="card">
        <h1>UPPER CASE CONVERTER</h1>

        <div className="field">
          <label>ENTER ANY TEXT !</label>
          <input
            type="text"
            onKeyUp={handleKeyUp}
            placeholder="Type something..."
          />
        </div>

        <div className="field">
          <label>HERE IS THE TEXT IN UPPER CASE</label>
          <input
            type="text"
            value={text.toUpperCase()}
            readOnly
          />
        </div>
      </div>
    </div>
  );
}

export default App;