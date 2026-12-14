// controllers/moodController.js
// Handles saving and retrieving mood entries

const db = require('../config/db');

// ── SAVE MOOD ────────────────────────────────────────────────────────────────
// POST /api/mood
// Receives: { mood }  (e.g. "Happy", "Sad", "Angry", "Neutral")
const saveMood = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in first.' });
    }

    const { mood } = req.body;
    const validMoods = ['Happy', 'Sad', 'Angry', 'Neutral', 'Anxious', 'Calm'];

    if (!mood || !validMoods.includes(mood)) {
      return res.status(400).json({ message: 'Please select a valid mood.' });
    }

    // Save mood with today's date
    const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
    await db.execute(
      'INSERT INTO moods (user_id, mood, date) VALUES (?, ?, ?)',
      [userId, mood, today]
    );

    res.status(201).json({ message: 'Mood saved successfully!' });
  } catch (error) {
    console.error('Save mood error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

// ── GET MOOD HISTORY ─────────────────────────────────────────────────────────
// GET /api/mood
// Returns all mood entries for the logged-in user
const getMoods = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in first.' });
    }

    // Fetch moods sorted by newest first
    const [moods] = await db.execute(
      'SELECT id, mood, date FROM moods WHERE user_id = ? ORDER BY date DESC, id DESC LIMIT 30',
      [userId]
    );

    res.json({ moods });
  } catch (error) {
    console.error('Get moods error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

module.exports = { saveMood, getMoods };
