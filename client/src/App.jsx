import Counter from "./components/Counter";
import Auth from "./components/Auth";
import { useSelector } from "react-redux";

export default function App() {
  const counter = useSelector((s) => s.counter);
  const auth = useSelector((s) => s.auth);
  const state = { counter, auth };
  return (
    <main>
      <h1>React Redux + JWT Demo</h1>
      <div className="grid"><Counter /><Auth /></div>
      <div className="card"><h2>Live Store State</h2>
        <pre>{JSON.stringify({ ...state, auth: { ...state.auth, token: state.auth.token ? state.auth.token.slice(0, 20) + "…" : null } }, null, 2)}</pre>
      </div>
    </main>
  );
}
