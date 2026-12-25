// MySQL / MariaDB access for registrations.
// Configure with DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME (see .env.example).
// All queries are parameterised, so user input is never concatenated into SQL.

const fs = require("fs");
const path = require("path");
const mysql = require("mysql2/promise");

const isConfigured = ["DB_HOST", "DB_USER", "DB_NAME"].every(
  (key) => process.env[key]
);

let pool = null;

function getPool() {
  if (!isConfigured) return null;

  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME,
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 5,
      connectTimeout: 10000,
      // The hosted MySQL server uses caching_sha2_password auth, which requires
      // a public key exchange on non-TLS connections. This flag enables that.
      allowPublicKeyRetrieval: true,
    });
  }

  return pool;
}

// Creates the table if it doesn't exist yet (same SQL as db/schema.sql).
async function initDb() {
  const db = getPool();

  if (!db) {
    console.warn(
      "Database not configured (DB_HOST/DB_USER/DB_NAME missing): " +
        "registrations will be emailed but NOT stored."
    );
    return false;
  }

  try {
    const schema = fs.readFileSync(
      path.join(__dirname, "db", "schema.sql"),
      "utf8"
    );
    await db.query(schema);
    console.log("Database connected; registrations table ready.");
    return true;
  } catch (error) {
    console.error("Database init failed:", error.message);
    return false;
  }
}

class DuplicateRegistrationError extends Error {}

// Returns the new registration id. Throws DuplicateRegistrationError when the
// same email has already registered for the same course.
async function saveRegistration(r) {
  const db = getPool();
  if (!db) return null;

  try {
    const [result] = await db.execute(
      `INSERT INTO registrations
         (first_name, last_name, age, parent_name, gender,
          country, city, phone, email, course)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        r.firstName,
        r.lastName,
        r.age,
        r.parentName || null,
        r.gender,
        r.country,
        r.city,
        r.phone,
        r.email,
        r.course,
      ]
    );
    return result.insertId;
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw new DuplicateRegistrationError();
    }
    throw error;
  }
}

module.exports = {
  isConfigured,
  initDb,
  saveRegistration,
  DuplicateRegistrationError,
};
