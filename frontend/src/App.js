import { useState } from "react";

function App() {
  const [nodeData, setNodeData] = useState(null);
  const [pyData, setPyData] = useState(null);

  const fetchBoth = async () => {
    try {
      // Fetch from Node backend
      const resNode = await fetch('/api/node/profile');
      const jsonNode = await resNode.json();
      setNodeData(jsonNode);

      // Fetch from FastAPI backend
      const resPy = await fetch('/api/py/profile');
      const jsonPy = await resPy.json();
      setPyData(jsonPy);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  return (
    <div style={{ fontFamily: "system-ui", padding: 20 }}>
      <h1>Frontend</h1>
      <button onClick={fetchBoth}>Fetch from Both Backends</button>

      {nodeData && (
        <div>
          <h2>Node Backend</h2>
          <pre>{JSON.stringify(nodeData, null, 2)}</pre>
        </div>
      )}

      {pyData && (
        <div>
          <h2>FastAPI Backend</h2>
          <pre>{JSON.stringify(pyData, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
