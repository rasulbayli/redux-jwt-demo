# React Redux + JWT Demo

A small full-stack application that demonstrates the **six core Redux concepts** and **JSON Web Token (JWT) authentication**.

- **Client:** React 18 + Redux + React-Redux + Redux-Thunk (Vite)
- **Server:** Node.js + Express + `jsonwebtoken`

![Login and counter](screenshots/1-counter-login.png)

---

## Part 1 – Redux Research

Redux is a predictable state container for JavaScript apps. The whole app state lives in one place, it can only change through actions, and those changes are made by pure functions. Data flows in one direction:

```
UI ──dispatch(action)──▶ Store ──calls──▶ Reducer(state, action) ──▶ new State ──notify subscribers──▶ UI re-renders
```

| # | Concept | What it is | Where it is in this app |
|---|---------|-----------|------------------------|
| 0 | **State** | A plain JS object holding all app data at a moment in time. Read-only. | `counterInitial` and `authInitial` in `client/src/redux/reducers.js` |
| 1 | **Store** | The single object holding the state tree. Created with `createStore(reducer)`. Exposes `getState()`, `dispatch()`, `subscribe()`. | `client/src/redux/store.js` |
| 2 | **Reducer** | A **pure** function `(state, action) => newState`. It never mutates state and has no side effects; it returns a new copy. | `counterReducer`, `authReducer`, combined with `combineReducers` |
| 3 | **Action** | A plain object with a `type` (and optional `payload`) that describes *what happened*. Action creators are functions that return actions. | `client/src/redux/actions.js` (`increment()`, `login()`…) |
| 4 | **Dispatch** | `store.dispatch(action)` is the **only** way to trigger a state change. In React you use the `useDispatch()` hook. | Button `onClick` handlers in `Counter.jsx` and `Auth.jsx` |
| 5 | **Subscribe** | `store.subscribe(listener)` registers a callback that runs after every dispatch. React-Redux uses it internally (`useSelector`). | `store.subscribe(...)` in `store.js` saves the token to `localStorage` and logs every state change |

**React-Redux bindings:** `<Provider store={store}>` makes the store available to the component tree, `useSelector` reads state, and `useDispatch` sends actions.

**Middleware (redux-thunk):** reducers must be pure, so asynchronous work (API calls) goes into *thunks*. These are action creators that return a function `(dispatch, getState) => {...}`. The `login` thunk calls the server and then dispatches `LOGIN_SUCCESS` or `LOGIN_FAILURE`.

---

## Part 2 – JWT Research

A **JSON Web Token** (RFC 7519) is a compact, URL-safe string for passing *claims* between two parties. It is **signed** (not encrypted), so the server can confirm it has not been tampered with. Because the server does not need to store sessions, the approach is called *stateless* authentication.

```
xxxxx.yyyyy.zzzzz
header.payload.signature
```

| Part | Contents | Example |
|------|----------|---------|
| **Header** | Algorithm and token type, Base64URL-encoded | `{"alg":"HS256","typ":"JWT"}` |
| **Payload** | Claims: registered (`sub`, `iat`, `exp`) and custom (`username`, `role`) | `{"sub":1,"username":"student","role":"admin","exp":...}` |
| **Signature** | `HMACSHA256(base64Url(header) + "." + base64Url(payload), secret)` | Proves the token was issued by the server |

**Authentication flow in this app:**

1. The user submits username and password. `POST /api/login`
2. The server checks the credentials and returns `jwt.sign(payload, SECRET, { expiresIn: "15m" })`
3. The client stores the token in the Redux store (and in `localStorage` via `subscribe`)
4. The client calls protected routes with the header `Authorization: Bearer <token>`
5. The `verifyToken` middleware runs `jwt.verify()`. A valid token gets **200**, a missing token gets **401**, and an invalid or expired token gets **403**

**Security notes:** the payload is only Base64-encoded, so anyone can read it. Never put secrets in it. Always use HTTPS, short expiry times and a strong secret kept in an environment variable. Hash passwords (for example with bcrypt). In production, consider storing tokens in `httpOnly` cookies to reduce XSS risk.

---

## Part 3 – The Application

### Features
- **Redux Counter:** increment, decrement and reset. Shows the action → reducer → state cycle.
- **JWT Login:** logs in against the Express server and receives a signed token.
- **Token viewer:** shows the token colour-coded (header / payload / signature) and the decoded header and payload.
- **Protected API call:** sends the Bearer token to `/api/profile` and displays the verified claims.
- **Live Store State:** shows the full Redux state tree, which updates on every dispatch.
- **Logout:** clears the token from the store and from `localStorage`.

### Project structure
```
redux-jwt-demo/
├── server/
│   └── index.js            # Express: /api/login (sign) and /api/profile (verify)
├── client/
│   ├── vite.config.js      # proxies /api to localhost:5000
│   └── src/
│       ├── main.jsx        # <Provider store={store}>
│       ├── App.jsx
│       ├── redux/
│       │   ├── actions.js  # action types, action creators, thunks
│       │   ├── reducers.js # initial state and pure reducers
│       │   └── store.js    # createStore and subscribe
│       └── components/
│           ├── Counter.jsx
│           └── Auth.jsx
└── screenshots/
```

### How to run
Requires Node.js 18 or later. Use two terminals:

```bash
# Terminal 1 – API server (http://localhost:5000)
cd server
npm install
npm start

# Terminal 2 – React client (http://localhost:5173)
cd client
npm install
npm run dev
```

Open http://localhost:5173 and log in with **student / password123**.

### API
| Method | Endpoint | Auth | Response |
|--------|----------|------|----------|
| POST | `/api/login` | none | `{ token, user }` or 401 |
| GET | `/api/profile` | `Bearer <token>` | `{ message, claims }`, or 401 / 403 |

---

## Screenshots

**1. Redux counter and login form**
![Counter](screenshots/1-counter-login.png)

**2. After login: JWT issued and decoded**
![JWT](screenshots/2-jwt-token.png)

**3. Protected route called with the Bearer token**
![Protected](screenshots/3-protected-route.png)

---

## References
- Redux docs – https://redux.js.org/introduction/core-concepts
- React-Redux docs – https://react-redux.js.org/
- JWT introduction – https://jwt.io/introduction
- RFC 7519 – https://datatracker.ietf.org/doc/html/rfc7519
- jsonwebtoken – https://github.com/auth0/node-jsonwebtoken
