// controllers/authController.js
// Handles signup and login logic

const bcrypt = require('bcryptjs');
const db = require('../config/db');

// ── SIGNUP ──────────────────────────────────────────────────────────────────
// POST /api/signup
// Receives: { name, email, password }
const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    // Check if email already exists
    const [existing] = await db.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    // Hash the password before saving (never store plain text!)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert new user into database
    await db.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    res.status(201).json({ message: 'Account created successfully! Please log in.' });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

// ── LOGIN ────────────────────────────────────────────────────────────────────
// POST /api/login
// Receives: { email, password }
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Find user by email
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const user = rows[0];

    // Compare entered password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Save user info in session
    req.session.userId = user.id;
    req.session.userName = user.name;

    res.json({
      message: 'Login successful!',
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

// ── LOGOUT ───────────────────────────────────────────────────────────────────
// POST /api/logout
const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Could not log out.' });
    }
    res.json({ message: 'Logged out successfully.' });
  });
};

// ── CHECK SESSION ─────────────────────────────────────────────────────────────
// GET /api/check-session  — frontend calls this to verify user is still logged in
const checkSession = (req, res) => {
  if (req.session.userId) {
    res.json({ loggedIn: true, name: req.session.userName, userId: req.session.userId });
  } else {
    res.json({ loggedIn: false });
  }
};

module.exports = { signup, login, logout, checkSession };
