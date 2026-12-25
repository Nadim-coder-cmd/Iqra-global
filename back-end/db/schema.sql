-- Iqra Foundation: relational registrations database (MySQL / MariaDB)
-- Import this file with phpMyAdmin (Import tab) or:  mysql -u USER -p DBNAME < schema.sql
--
--   students 1 ──< enrollments >── 1 courses
--
-- A student can enrol in many courses; a course has many students.

CREATE TABLE IF NOT EXISTS students (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name   VARCHAR(100) NOT NULL,
  last_name    VARCHAR(100) NOT NULL,
  age          TINYINT UNSIGNED NOT NULL,
  parent_name  VARCHAR(150) NULL COMMENT 'Parent/guardian, only for students under 14',
  gender       VARCHAR(10)  NOT NULL,
  country      VARCHAR(100) NOT NULL,
  city         VARCHAR(100) NOT NULL,
  phone        VARCHAR(30)  NOT NULL COMMENT 'Includes country code, e.g. +1 5551234567',
  email        VARCHAR(190) NOT NULL,
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  -- Siblings may share a parent's email, so identity is email + name.
  UNIQUE KEY uq_student (email, first_name, last_name),
  KEY idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS courses (
  id           INT UNSIGNED NOT NULL,
  name         VARCHAR(40)  NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_course_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS enrollments (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  student_id   INT UNSIGNED NOT NULL,
  course_id    INT UNSIGNED NOT NULL,
  status       VARCHAR(20)  NOT NULL DEFAULT 'new' COMMENT 'new / contacted / enrolled / declined',
  enrolled_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_student_course (student_id, course_id),
  KEY idx_course (course_id),
  CONSTRAINT fk_enrollment_student FOREIGN KEY (student_id)
    REFERENCES students (id) ON DELETE CASCADE,
  CONSTRAINT fk_enrollment_course FOREIGN KEY (course_id)
    REFERENCES courses (id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- The five programs offered (safe to re-run).
INSERT IGNORE INTO courses (id, name) VALUES
  (1, 'Maktab Online'),
  (2, 'Arabic I'),
  (3, 'Arabic II'),
  (4, 'Fiqh I'),
  (5, 'Fiqh II');
