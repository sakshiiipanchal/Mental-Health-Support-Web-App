// server.js
// This is the main entry point of our backend server

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// ── MIDDLEWARE ────────────────────────────────────────────────────────────────

// Allow frontend (on same origin) to make requests
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true  // Important for sessions to work
}));

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Session setup — keeps user logged in between requests
app.use(session({
  secret: 'mentalhealth_secret_key_change_in_production', // Change this in production!
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,         // Set to true if using HTTPS
    maxAge: 24 * 60 * 60 * 1000  // Session lasts 24 hours
  }
}));

// Serve all HTML/CSS/JS files from the 'frontend' folder
app.use(express.static(path.join(__dirname, '../frontend')));

// ── ROUTES ────────────────────────────────────────────────────────────────────

// Import route files
const authRoutes        = require('./routes/authRoutes');
const moodRoutes        = require('./routes/moodRoutes');
const journalRoutes     = require('./routes/journalRoutes');
const affirmationRoutes = require('./routes/affirmationRoutes');

// Register routes with their base paths
app.use('/api', authRoutes);               // /api/login, /api/signup, etc.
app.use('/api/mood', moodRoutes);          // /api/mood
app.use('/api/journal', journalRoutes);    // /api/journal
app.use('/api/affirmation', affirmationRoutes); // /api/affirmation

// ── DEFAULT ROUTE ─────────────────────────────────────────────────────────────
// When someone visits http://localhost:3000 — send them to login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ── START SERVER ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
  console.log(`📁 Serving frontend from: frontend/`);
});
