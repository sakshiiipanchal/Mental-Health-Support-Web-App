// controllers/journalController.js
// Handles saving and retrieving journal entries

const db = require('../config/db');

// ── SAVE JOURNAL ENTRY ────────────────────────────────────────────────────────
// POST /api/journal
// Receives: { title, content }
const saveJournal = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in first.' });
    }

    const { title, content } = req.body;

    if (!content || content.trim() === '') {
      return res.status(400).json({ message: 'Journal content cannot be empty.' });
    }

    const entryTitle = title && title.trim() !== '' ? title.trim() : 'Untitled Entry';
    const today = new Date().toISOString().split('T')[0];

    await db.execute(
      'INSERT INTO journals (user_id, title, content, date) VALUES (?, ?, ?, ?)',
      [userId, entryTitle, content.trim(), today]
    );

    res.status(201).json({ message: 'Journal entry saved!' });
  } catch (error) {
    console.error('Save journal error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

// ── GET JOURNAL ENTRIES ───────────────────────────────────────────────────────
// GET /api/journal
// Returns all journal entries for the logged-in user
const getJournals = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in first.' });
    }

    const [journals] = await db.execute(
      'SELECT id, title, content, date FROM journals WHERE user_id = ? ORDER BY date DESC, id DESC',
      [userId]
    );

    res.json({ journals });
  } catch (error) {
    console.error('Get journals error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

// ── DELETE JOURNAL ENTRY ──────────────────────────────────────────────────────
// DELETE /api/journal/:id
const deleteJournal = async (req, res) => {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ message: 'Please log in first.' });
    }

    const { id } = req.params;

    // Make sure the entry belongs to this user before deleting
    await db.execute(
      'DELETE FROM journals WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    res.json({ message: 'Entry deleted.' });
  } catch (error) {
    console.error('Delete journal error:', error);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

module.exports = { saveJournal, getJournals, deleteJournal };
