// routes/moodRoutes.js
const express = require('express');
const router = express.Router();
const { saveMood, getMoods } = require('../controllers/moodController');

// POST /api/mood  — Save a new mood entry
router.post('/', saveMood);

// GET  /api/mood  — Get all mood entries for the logged-in user
router.get('/', getMoods);

module.exports = router;
