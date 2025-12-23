import { useState } from "react";

const CounterApp = () => {
  const [num, setNum] = useState(0);

  function increment() {
    setNum(num + 1);
  }

  function decrement() {
    setNum(num - 1);
  }

  return (
    <div>
      <h2>Counter App</h2>
      <h3>{num}</h3>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default CounterApp;
