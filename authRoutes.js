// routes/authRoutes.js
// Defines URL paths for authentication

const express = require('express');
const router = express.Router();
const { signup, login, logout, checkSession } = require('../controllers/authController');

// POST /api/signup  — Create a new account
router.post('/signup', signup);

// POST /api/login   — Log in
router.post('/login', login);

// POST /api/logout  — Log out
router.post('/logout', logout);

// GET  /api/check-session — Check if user is still logged in
router.get('/check-session', checkSession);

module.exports = router;
