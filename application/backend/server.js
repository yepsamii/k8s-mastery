const express = require("express");
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || "todo",
  password: process.env.DB_PASSWORD || "todo",
  database: process.env.DB_NAME || "todo",
});

const app = express();
app.use(express.json());

// CORS: allow all origins
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Methods",
    "GET, POST, PATCH, DELETE, OPTIONS",
  );
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => {
    console.error(e);
    res.status(500).json({ error: "internal error" });
  });

app.get(
  "/healthz",
  wrap(async (_req, res) => {
    await pool.query("SELECT 1");
    res.send("ok");
  }),
);

app.get(
  "/api/todos",
  wrap(async (_req, res) => {
    const { rows } = await pool.query(
      "SELECT id, title, done FROM todos ORDER BY id",
    );
    res.json(rows);
  }),
);

app.post(
  "/api/todos",
  wrap(async (req, res) => {
    const title = String(req.body.title || "").trim();
    if (!title) return res.status(400).json({ error: "title required" });
    const { rows } = await pool.query(
      "INSERT INTO todos (title) VALUES ($1) RETURNING id, title, done",
      [title],
    );
    res.status(201).json(rows[0]);
  }),
);

app.patch(
  "/api/todos/:id",
  wrap(async (req, res) => {
    const { rows } = await pool.query(
      "UPDATE todos SET done = NOT done WHERE id = $1 RETURNING id, title, done",
      [req.params.id],
    );
    rows[0] ? res.json(rows[0]) : res.status(404).json({ error: "not found" });
  }),
);

app.delete(
  "/api/todos/:id",
  wrap(async (req, res) => {
    await pool.query("DELETE FROM todos WHERE id = $1", [req.params.id]);
    res.status(204).end();
  }),
);

// DB may not be ready yet in k8s: retry until it is.
async function init() {
  for (;;) {
    try {
      await pool.query(`CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY, title TEXT NOT NULL, done BOOLEAN NOT NULL DEFAULT false)`);
      return;
    } catch (e) {
      console.log("waiting for db:", e.message);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
}

init().then(() => app.listen(3000, () => console.log("backend on :3000")));
