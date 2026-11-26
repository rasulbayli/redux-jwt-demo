// 3 - ACTIONS: plain objects describing "what happened"
export const INCREMENT = "counter/increment";
export const DECREMENT = "counter/decrement";
export const RESET = "counter/reset";
export const LOGIN_REQUEST = "auth/loginRequest";
export const LOGIN_SUCCESS = "auth/loginSuccess";
export const LOGIN_FAILURE = "auth/loginFailure";
export const LOGOUT = "auth/logout";
export const PROFILE_LOADED = "auth/profileLoaded";

// Action creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });
export const reset = () => ({ type: RESET });
export const logout = () => ({ type: LOGOUT });

// Async action (thunk): calls the API, then dispatches plain actions
export const login = (username, password) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const res = await fetch("/api/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    dispatch({ type: LOGIN_SUCCESS, payload: data });
  } catch (e) { dispatch({ type: LOGIN_FAILURE, payload: e.message }); }
};

// Sends the JWT in the Authorization header to a protected route
export const fetchProfile = () => async (dispatch, getState) => {
  const { token } = getState().auth;
  const res = await fetch("/api/profile", { headers: { Authorization: `Bearer ${token}` } });
  const data = await res.json();
  if (!res.ok) return dispatch({ type: LOGIN_FAILURE, payload: data.message });
  dispatch({ type: PROFILE_LOADED, payload: data });
};
