import useCounter from "./useCounter";

function App() {
  const count = useCounter(store => store.count);
  const incrementCount = useCounter(s => s.incrementCount);
  const decrementCount = useCounter(s => s.decrementCount);
  const decrementFive = useCounter(s => s.decrementFive);
  const incrementFive = useCounter(s => s.incrementFive);
  const reset = useCounter(s => s.reset);

  return (
    <>
      <h1>{count}</h1>
      <button onClick={incrementCount}>+</button>
      <button onClick={decrementCount}>-</button>
      <button onClick={decrementFive}>-5</button>
      <button onClick={incrementFive}>+5</button>
      <button onClick={reset}>reset</button>
    </>
  )
}

export default App
