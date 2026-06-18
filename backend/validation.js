// Shared input validation for item submissions.

const LIMITS = {
  title: 120,
  description: 1000,
  contact: 30,
  category: 50,
  district: 50,
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// Kazakhstan phone numbers. Normalize to digits, then accept either a local
// 10-digit number or an 11-digit number starting with 7/8 (e.g. +7 (701) 234-56-78).
function isValidContact(contact) {
  const digits = String(contact || "").replace(/\D/g, "");
  if (digits.length === 10) return true;
  if (digits.length === 11 && /^[78]/.test(digits)) return true;
  return false;
}

// Returns { value } with trimmed fields on success, or { error } with a message.
function validateItemInput(body = {}) {
  const type = String(body.type || "");
  const title = String(body.title || "").trim();
  const category = String(body.category || "").trim();
  const district = String(body.district || "").trim();
  const date = String(body.date || "").trim();
  const contact = String(body.contact || "").trim();
  const description = String(body.description || "").trim();

  if (type !== "lost" && type !== "found") {
    return { error: "Type must be 'lost' or 'found'." };
  }
  if (!title) {
    return { error: "Title is required." };
  }
  if (title.length > LIMITS.title) {
    return { error: `Title must be at most ${LIMITS.title} characters.` };
  }
  if (!category) {
    return { error: "Category is required." };
  }
  if (category.length > LIMITS.category) {
    return { error: "Category is too long." };
  }
  if (!district) {
    return { error: "District is required." };
  }
  if (district.length > LIMITS.district) {
    return { error: "District is too long." };
  }
  if (!DATE_RE.test(date)) {
    return { error: "Date must be in YYYY-MM-DD format." };
  }
  if (!contact) {
    return { error: "Contact is required." };
  }
  if (contact.length > LIMITS.contact) {
    return { error: "Contact is too long." };
  }
  if (!isValidContact(contact)) {
    return { error: "Enter a valid phone number." };
  }
  if (description.length > LIMITS.description) {
    return { error: `Description must be at most ${LIMITS.description} characters.` };
  }

  return { value: { type, title, category, district, date, contact, description } };
}

module.exports = { validateItemInput, isValidContact, LIMITS };
