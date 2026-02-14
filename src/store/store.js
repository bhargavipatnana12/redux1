import { configureStore } from "@reduxjs/toolkit";
import ReduxCounterReducer from "./Slices/ReduxCounterSlice";
import ReduxCounter from "../ReduxCounter";
const store = configureStore({
  name: "store",
  reducer: { ReduxCounter: ReduxCounterReducer },
});
export default store;
