import { combineReducers } from "redux";
import * as A from "./actions";

// 0 - STATE: the initial shape of the data
const counterInitial = { value: 0 };
const authInitial = { token: localStorage.getItem("token"), user: null, profile: null, loading: false, error: null };

// 2 - REDUCERS: pure functions (state, action) => newState. Never mutate.
function counterReducer(state = counterInitial, action) {
  switch (action.type) {
    case A.INCREMENT: return { ...state, value: state.value + 1 };
    case A.DECREMENT: return { ...state, value: state.value - 1 };
    case A.RESET: return counterInitial;
    default: return state;
  }
}

function authReducer(state = authInitial, action) {
  switch (action.type) {
    case A.LOGIN_REQUEST: return { ...state, loading: true, error: null };
    case A.LOGIN_SUCCESS: return { ...state, loading: false, token: action.payload.token, user: action.payload.user };
    case A.LOGIN_FAILURE: return { ...state, loading: false, error: action.payload };
    case A.PROFILE_LOADED: return { ...state, profile: action.payload };
    case A.LOGOUT: return { token: null, user: null, profile: null, loading: false, error: null };
    default: return state;
  }
}

export default combineReducers({ counter: counterReducer, auth: authReducer });
