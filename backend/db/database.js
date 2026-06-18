const { DatabaseSync } = require("node:sqlite");
const path = require("path");

const db = new DatabaseSync(path.join(__dirname, "..", "qala_tabys.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id          TEXT    PRIMARY KEY,
    type        TEXT    NOT NULL CHECK(type IN ('lost', 'found')),
    title       TEXT    NOT NULL,
    category    TEXT    NOT NULL,
    district    TEXT    NOT NULL,
    date        TEXT    NOT NULL,
    contact     TEXT    NOT NULL,
    description TEXT    NOT NULL DEFAULT '',
    imageUrl    TEXT    NOT NULL DEFAULT '',
    latitude    REAL    NOT NULL,
    longitude   REAL    NOT NULL,
    createdAt   INTEGER NOT NULL DEFAULT (CAST(strftime('%s', 'now') AS INTEGER) * 1000)
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id           TEXT    PRIMARY KEY,
    email        TEXT    NOT NULL UNIQUE,
    name         TEXT    NOT NULL DEFAULT '',
    passwordHash TEXT    NOT NULL,
    isAdmin      INTEGER NOT NULL DEFAULT 0,
    createdAt    INTEGER NOT NULL DEFAULT (CAST(strftime('%s', 'now') AS INTEGER) * 1000)
  )
`);

// Migrations: add columns to items created before these features existed.
const itemColumns = db.prepare("PRAGMA table_info(items)").all();
if (!itemColumns.some((column) => column.name === "userId")) {
  db.exec("ALTER TABLE items ADD COLUMN userId TEXT");
}
if (!itemColumns.some((column) => column.name === "resolved")) {
  db.exec("ALTER TABLE items ADD COLUMN resolved INTEGER NOT NULL DEFAULT 0");
}

module.exports = db;
