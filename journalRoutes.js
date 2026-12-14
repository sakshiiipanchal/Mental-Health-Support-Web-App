// routes/journalRoutes.js
const express = require('express');
const router = express.Router();
const { saveJournal, getJournals, deleteJournal } = require('../controllers/journalController');

// POST   /api/journal      — Save a new journal entry
router.post('/', saveJournal);

// GET    /api/journal      — Get all journal entries
router.get('/', getJournals);

// DELETE /api/journal/:id  — Delete a journal entry by ID
router.delete('/:id', deleteJournal);

module.exports = router;
