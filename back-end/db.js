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
      multipleStatements: true, // schema.sql has several statements; app queries use execute()
    });
  }

  return pool;
}

// Creates the tables if they don't exist yet (same SQL as db/schema.sql).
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
    console.log("Database connected; students/courses/enrollments tables ready.");
    return true;
  } catch (error) {
    console.error("Database init failed:", error.message);
    return false;
  }
}

class DuplicateRegistrationError extends Error {}
class UnknownCourseError extends Error {}

// Saves a registration across the relational tables:
//   students (find or create) -> courses (lookup) -> enrollments (insert).
// Returns the new enrollment id. Throws DuplicateRegistrationError when that
// student is already enrolled in that course, UnknownCourseError if the course
// name isn't in the courses table.
async function saveRegistration(r) {
  const pool = getPool();
  if (!pool) return null;

  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    const [courses] = await conn.execute(
      "SELECT id FROM courses WHERE name = ?",
      [r.course]
    );
    if (courses.length === 0) throw new UnknownCourseError(r.course);
    const courseId = courses[0].id;

    // Same email + name = same student (siblings can share a parent's email).
    const [existing] = await conn.execute(
      `SELECT id FROM students
        WHERE email = ? AND first_name = ? AND last_name = ?`,
      [r.email, r.firstName, r.lastName]
    );

    let studentId;
    if (existing.length > 0) {
      studentId = existing[0].id;
      // Keep contact details current with the latest sign-up.
      await conn.execute(
        `UPDATE students
            SET age = ?, parent_name = ?, gender = ?,
                country = ?, city = ?, phone = ?
          WHERE id = ?`,
        [
          r.age,
          r.parentName || null,
          r.gender,
          r.country,
          r.city,
          r.phone,
          studentId,
        ]
      );
    } else {
      const [inserted] = await conn.execute(
        `INSERT INTO students
           (first_name, last_name, age, parent_name, gender,
            country, city, phone, email)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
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
        ]
      );
      studentId = inserted.insertId;
    }

    const [enrollment] = await conn.execute(
      "INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)",
      [studentId, courseId]
    );

    await conn.commit();
    return enrollment.insertId;
  } catch (error) {
    await conn.rollback().catch(() => {});
    if (error.code === "ER_DUP_ENTRY") {
      throw new DuplicateRegistrationError();
    }
    throw error;
  } finally {
    conn.release();
  }
}

module.exports = {
  isConfigured,
  initDb,
  saveRegistration,
  DuplicateRegistrationError,
  UnknownCourseError,
};
