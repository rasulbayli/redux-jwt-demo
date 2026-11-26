import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = process.env.JWT_SECRET || "dev-secret-change-me";
// Demo user store (never store plain passwords in real apps — hash with bcrypt)
const USERS = [{ id: 1, username: "student", password: "password123", role: "admin" }];

// 1) Login -> issue a signed JWT (header.payload.signature)
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const user = USERS.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign({ sub: user.id, username: user.username, role: user.role }, SECRET, { expiresIn: "15m" });
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
});

// 2) Middleware -> verify "Authorization: Bearer <token>"
function verifyToken(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "No token provided" });
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch (e) { res.status(403).json({ message: "Invalid or expired token" }); }
}

// 3) Protected route
app.get("/api/profile", verifyToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, your token is valid!`, claims: req.user });
});

app.listen(5000, () => console.log("JWT server running on http://localhost:5000"));
