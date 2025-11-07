-- MySQL table creation

CREATE DATABASE IF NOT EXISTS live_sessions_db;
USE live_sessions_db;

CREATE TABLE IF NOT EXISTS live_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type VARCHAR(20) NOT NULL,
  unique_id VARCHAR(64) NOT NULL,
  userurl TEXT NOT NULL
);