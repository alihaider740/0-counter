import { useState } from "react";

function App() {
  const [count, setCount] = useState(10)
  function increament() {
    setCount(count + 1);
  }
  function decreament() {
    setCount(count - 1);
  }







  return (
    <div>
      <h1>My Counter {count}</h1>
      <button onClick={increament}>INCREAMENT</button>
      <button onClick={decreament}>DECREAMENT</button>
      <h1>I am doing in react</h1>
      <h2>Ali haider</h2>
      <p>jshfuewhfuwfhkhkefhkshfekfhkfhewkhekufhkfe
        sjkskjfshfkjshdfkjdshfkjdsffhkshekwhkhfkhsfueshf
        fhdskhfeksfsjfhkjfhkdsfsafjakfjsagfiu
        fdskjheskfhjdsfhsjfsf
      </p>
    </div>
  );
}

export default App;
