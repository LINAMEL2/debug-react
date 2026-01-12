import { useState } from "react";
import Child from "./Child";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Compteur : {count}</h1>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <Child message="Bonjour depuis App!" />
    </div>
  );
}

export default App;
