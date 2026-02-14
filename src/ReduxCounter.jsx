import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./store/Slices/ReduxCounterSlice";
function ReduxCounter() {
  const value = useSelector((state) => state.ReduxCounter.count);
  const action = useSelector((state) => state.ReduxCounter.performedAction);
  const dispatch = useDispatch();
  function increaseValue() {
    return dispatch(increment("increment"));
  }
  function decreaseValue() {
    dispatch(decrement("decrement"));
  }
  function resetValue() {
    return dispatch(reset("reset"));
  }
  return (
    <>
      <h1>Im from redux counter</h1>
      <h3 style={{ textAlign: "center" }}>Performed Action : {action}</h3>
      <h1 style={{ textAlign: "center", fontSize: "50px" }}>{value}</h1>
      <h3></h3>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <button
          onClick={() => {
            increaseValue();
          }}
        >
          increment
        </button>
        <button onClick={() => resetValue()}>Reset</button>
        <button
          onClick={() => {
            decreaseValue();
          }}
        >
          decrement
        </button>
      </div>
    </>
  );
}
export default ReduxCounter;
