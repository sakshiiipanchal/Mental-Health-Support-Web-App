-- ============================================================
--  DATABASE SETUP FOR MENTAL HEALTH SUPPORT APP
--  Run this file in your MySQL client or MySQL Workbench
-- ============================================================

-- Step 1: Create the database
CREATE DATABASE IF NOT EXISTS mental_health_db;

-- Step 2: Use the database
USE mental_health_db;

-- ── TABLE: users ─────────────────────────────────────────────
-- Stores registered user accounts
CREATE TABLE IF NOT EXISTS users (
  id       INT          AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100) NOT NULL,
  email    VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,           -- stores bcrypt hash
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── TABLE: moods ─────────────────────────────────────────────
-- Stores daily mood entries per user
CREATE TABLE IF NOT EXISTS moods (
  id      INT         AUTO_INCREMENT PRIMARY KEY,
  user_id INT         NOT NULL,
  mood    VARCHAR(50) NOT NULL,             -- e.g. Happy, Sad, Angry, Neutral
  date    DATE        NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── TABLE: journals ──────────────────────────────────────────
-- Stores journal/diary entries per user
CREATE TABLE IF NOT EXISTS journals (
  id      INT          AUTO_INCREMENT PRIMARY KEY,
  user_id INT          NOT NULL,
  title   VARCHAR(200) DEFAULT 'Untitled Entry',
  content TEXT         NOT NULL,
  date    DATE         NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ── VERIFY: check all tables were created ────────────────────
SHOW TABLES;

-- ============================================================
-- That's it! Now update backend/config/db.js with your
-- MySQL username and password, then run the server.
-- ============================================================
