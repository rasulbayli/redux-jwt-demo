import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout, fetchProfile } from "../redux/actions";

function decode(token) {
  const [h, p] = token.split(".").slice(0, 2).map((x) => JSON.parse(atob(x.replace(/-/g, "+").replace(/_/g, "/"))));
  return { header: h, payload: p };
}

export default function Auth() {
  const { token, loading, error, profile } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [u, setU] = useState("student");
  const [p, setP] = useState("password123");

  if (!token) return (
    <div className="card">
      <h2>JWT Login</h2>
      <form onSubmit={(e) => { e.preventDefault(); dispatch(login(u, p)); }}>
        <input value={u} onChange={(e) => setU(e.target.value)} placeholder="username" />
        <input type="password" value={p} onChange={(e) => setP(e.target.value)} placeholder="password" />
        <button disabled={loading}>{loading ? "Logging in…" : "Login"}</button>
      </form>
      {error && <p className="err">{error}</p>}
      <small>Demo user: student / password123</small>
    </div>
  );

  const [h, pl, sig] = token.split(".");
  const d = decode(token);
  return (
    <div className="card">
      <h2>Authenticated ✅</h2>
      <p>Token (header.payload.signature):</p>
      <code className="tok"><span className="h">{h}</span>.<span className="p">{pl}</span>.<span className="s">{sig}</span></code>
      <pre>{JSON.stringify(d, null, 2)}</pre>
      <button onClick={() => dispatch(fetchProfile())}>Call protected /api/profile</button>
      <button onClick={() => dispatch(logout())}>Logout</button>
      {profile && <pre className="ok">{JSON.stringify(profile, null, 2)}</pre>}
      {error && <p className="err">{error}</p>}
    </div>
  );
}
