import { useState } from 'react'
import './App.css'

function App() {
  const [numA, setNumA] = useState("");
  const [numB, setNumB] = useState("");
  const [result, setResult] = useState("");
  const [isError, setIsError] = useState(false);

  const handleCompute = () => {
    const a = parseFloat(numA);
    const b = parseFloat(numB);

    if (isNaN(a) || isNaN(b)) {
      setResult("A and B must be numbers!");
      setIsError(true);
    } else {
      setResult(a + b);
      setIsError(false);
    }
  };

  return (
    <div className="wrapper">
      <div className="card">
        <h1>CALCULATOR</h1>

        <div className="field">
          <label>A -</label>
          <input
            type="text"
            value={numA}
            onChange={(e) => setNumA(e.target.value)}
            placeholder="Enter number A"
          />
        </div>

        <div className="field">
          <label>B -</label>
          <input
            type="text"
            value={numB}
            onChange={(e) => setNumB(e.target.value)}
            placeholder="Enter number B"
          />
        </div>

        <div className="field">
          <label>A + B =</label>
          <input
            type="text"
            value={result}
            readOnly
            className={isError ? "error" : ""}
            placeholder="Result will appear here"
          />
        </div>

        <button onClick={handleCompute}>Compute</button>
      </div>
    </div>
  );
}

export default App;
