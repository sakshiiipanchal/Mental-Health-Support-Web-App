// config/db.js
// This file sets up the MySQL database connection

const mysql = require('mysql2');

// Create a connection pool (better than single connection - handles multiple requests)
const pool = mysql.createPool({
  host: 'localhost',        // Your MySQL server host
  user: 'root',             // Your MySQL username
  password: 'yourpassword', // ← CHANGE THIS to your MySQL password
  database: 'mental_health_db', // Database name we'll create
  waitForConnections: true,
  connectionLimit: 10,      // Max 10 connections at a time
  queueLimit: 0
});

// Convert pool to use Promises (so we can use async/await)
const promisePool = pool.promise();

module.exports = promisePool;
