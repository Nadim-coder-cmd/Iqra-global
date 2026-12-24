-- Iqra Foundation: registrations database (MySQL / MariaDB)
-- Import this file with phpMyAdmin (Import tab) or:  mysql -u USER -p DBNAME < schema.sql

CREATE TABLE IF NOT EXISTS registrations (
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
  course       VARCHAR(40)  NOT NULL,
  status       VARCHAR(20)  NOT NULL DEFAULT 'new' COMMENT 'new / contacted / enrolled / declined',
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_email_course (email, course),
  KEY idx_created_at (created_at),
  KEY idx_course (course)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
