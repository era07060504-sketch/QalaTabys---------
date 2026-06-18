const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

const db = require("./db/database");
const itemsRouter = require("./routes/items");
const authRouter = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 4000;

// Restrict CORS to known origins. Configure via ALLOWED_ORIGINS in .env
// (comma-separated). Defaults cover the local dev frontend.
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  "http://localhost:3000,http://127.0.0.1:3000"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin / non-browser requests (no Origin header) and
      // any explicitly allow-listed origin.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/auth", authRouter);
app.use("/items", itemsRouter);

app.get("/", (req, res) => {
  res.send("QalaTabys backend is running (SQLite)");
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log(`Database: ${path.join(__dirname, "qala_tabys.db")}`);
});
