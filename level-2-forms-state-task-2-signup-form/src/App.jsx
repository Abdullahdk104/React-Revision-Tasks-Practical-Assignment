import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  
  const increase = () => {
    setCount(count + 1);
  };

  
  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

 
  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>😄 Emoji Counter Game</h1>

      <h2>Count: {count}    </h2>

      
           <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>

      
      <p>
        {count === 0 ? "Game start karo 😐" : count < 5 ? "Keep going 🙂" : "Awesome! 😄🎉"}
      </p>
    </div>
  );
}

export default App;
