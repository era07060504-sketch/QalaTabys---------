const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const db = require("../db/database");
const { optionalAuth } = require("../auth");
const rateLimit = require("../rateLimit");
const { validateItemInput } = require("../validation");

const router = express.Router();
const uploadDir = path.join(__dirname, "..", "uploads");

// Limit how often a single IP can publish, to curb spam.
const createLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  message: "Too many submissions from this address. Try again later.",
});

// Owner or admin may modify (delete / change status of) an item.
function canModify(item, user) {
  if (!user) return false;
  if (user.isAdmin) return true;
  return Boolean(item.userId && item.userId === user.id);
}

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Invalid image file"), false);
    }
    cb(null, true);
  },
  limits: { fileSize: 3 * 1024 * 1024 },
});

router.get("/", (req, res, next) => {
  try {
    const items = db.prepare("SELECT * FROM items ORDER BY createdAt DESC").all();
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.post("/", createLimiter, optionalAuth, upload.single("image"), (req, res, next) => {
  try {
    const { latitude, longitude } = req.body;
    const lat = Number(latitude);
    const lng = Number(longitude);

    const result = validateItemInput(req.body);
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }
    const { type, title, category, district, date, contact, description } = result.value;

    if (latitude == null || longitude == null || !Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({ error: "Latitude and longitude must be valid numbers." });
    }

    const imageUrl = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : "";

    const id = crypto.randomUUID();
    const createdAt = Date.now();
    const userId = req.user ? req.user.id : null;

    db.prepare(`
      INSERT INTO items (id, type, title, category, district, date, contact, description, imageUrl, latitude, longitude, createdAt, userId)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, type, title, category, district, date, contact, description, imageUrl, lat, lng, createdAt, userId);

    const item = db.prepare("SELECT * FROM items WHERE id = ?").get(id);
    console.log("[POST /items] saved:", item);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", optionalAuth, (req, res, next) => {
  try {
    const item = db.prepare("SELECT * FROM items WHERE id = ?").get(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found." });
    }

    if (!canModify(item, req.user)) {
      return res.status(403).json({
        error: req.user
          ? "You can only delete your own listings."
          : "Please sign in to delete listings.",
      });
    }

    if (item.imageUrl) {
      const filename = path.basename(item.imageUrl);
      const filepath = path.join(uploadDir, filename);
      fs.unlink(filepath, () => {});
    }

    db.prepare("DELETE FROM items WHERE id = ?").run(req.params.id);
    res.json({ message: "Item deleted successfully." });
  } catch (error) {
    next(error);
  }
});

// Update an item's resolved status (owner or admin only).
router.patch("/:id", optionalAuth, (req, res, next) => {
  try {
    const item = db.prepare("SELECT * FROM items WHERE id = ?").get(req.params.id);
    if (!item) {
      return res.status(404).json({ error: "Item not found." });
    }

    if (!canModify(item, req.user)) {
      return res.status(403).json({
        error: req.user
          ? "You can only update your own listings."
          : "Please sign in to update listings.",
      });
    }

    if (typeof req.body.resolved === "undefined") {
      return res.status(400).json({ error: "Nothing to update." });
    }

    const resolved =
      req.body.resolved === true ||
      req.body.resolved === "true" ||
      req.body.resolved === 1 ||
      req.body.resolved === "1"
        ? 1
        : 0;

    db.prepare("UPDATE items SET resolved = ? WHERE id = ?").run(resolved, req.params.id);
    const updated = db.prepare("SELECT * FROM items WHERE id = ?").get(req.params.id);
    res.json(updated);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
