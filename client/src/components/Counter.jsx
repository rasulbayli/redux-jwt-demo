import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../redux/actions";

export default function Counter() {
  const value = useSelector((s) => s.counter.value);   // read state from store
  const dispatch = useDispatch();                      // 4 - DISPATCH
  return (
    <div className="card">
      <h2>Redux Counter</h2>
      <p className="big">{value}</p>
      <button onClick={() => dispatch(decrement())}>−</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
