const express = require("express");
const crypto = require("crypto");
const db = require("../db/database");
const {
  hashPassword,
  verifyPassword,
  signToken,
  requireAuth,
  isAdminEmail,
} = require("../auth");
const rateLimit = require("../rateLimit");

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Throttle auth attempts to slow down credential stuffing / spam signups.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: "Too many authentication attempts. Try again in a few minutes.",
});

function publicUser(row) {
  return {
    id: row.id,
    email: row.email,
    name: row.name || "",
    isAdmin: Boolean(row.isAdmin),
  };
}

function tokenForUser(user) {
  return signToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    isAdmin: Boolean(user.isAdmin),
  });
}

router.post("/register", authLimiter, (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const name = String(req.body.name || "").trim().slice(0, 80);

    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ error: "A valid email is required." });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ error: "Password must be at least 8 characters." });
    }

    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (existing) {
      return res.status(409).json({ error: "This email is already registered." });
    }

    const id = crypto.randomUUID();
    const passwordHash = hashPassword(password);
    const isAdmin = isAdminEmail(email) ? 1 : 0;

    db.prepare(
      `INSERT INTO users (id, email, name, passwordHash, isAdmin)
       VALUES (?, ?, ?, ?, ?)`
    ).run(id, email, name, passwordHash, isAdmin);

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
    const token = tokenForUser(user);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

router.post("/login", authLimiter, (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    // Always run a verification to keep timing roughly constant.
    const ok = user
      ? verifyPassword(password, user.passwordHash)
      : verifyPassword(password, "00:00");

    if (!user || !ok) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const token = tokenForUser(user);
    res.json({ token, user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

router.get("/me", requireAuth, (req, res, next) => {
  try {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
    if (!user) {
      return res.status(404).json({ error: "User not found." });
    }
    res.json({ user: publicUser(user) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
