# QalaTabys Backend

Express + SQLite API for QalaTabys.

Uses the built-in `node:sqlite` module (experimental), so it requires
**Node.js 22+** and runs with the `--experimental-sqlite` flag (already
wired into the npm scripts). The database file `qala_tabys.db` is created
automatically on first run.

## Files

```text
server.js        # Express app entry point (CORS allow-list)
db/database.js   # SQLite init + schema (node:sqlite), items + users
auth.js          # JWT (HS256) + scrypt password hashing + auth middleware
rateLimit.js     # In-memory rate limiter (no external deps)
routes/items.js  # Item API routes (ownership-checked delete)
routes/auth.js   # Register / login / me
uploads/         # Uploaded images
.env.example     # Example environment variables
```

## Setup

```bash
cd backend
npm install
```

Create `.env` from `.env.example` and update values if needed.

## Run

```bash
npm run dev
```

Default API URL:

```text
http://localhost:4000
```

## API

- `GET /items` - get all items
- `POST /items` - create an item with `multipart/form-data`
- `DELETE /items/:id` - delete an item by id

## Notes

- Images are stored in `backend/uploads`.
- Uploaded images are served from `/uploads/<filename>`.
- CORS is enabled for local frontend development.
