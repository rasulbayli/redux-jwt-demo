import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers";

// 1 - STORE: the single source of truth holding the whole state tree
export const store = createStore(rootReducer, applyMiddleware(thunk));

// 5 - SUBSCRIBE: run a callback every time the state changes
store.subscribe(() => {
  const { token } = store.getState().auth;
  token ? localStorage.setItem("token", token) : localStorage.removeItem("token");
  console.log("[subscribe] state changed:", store.getState());
});
