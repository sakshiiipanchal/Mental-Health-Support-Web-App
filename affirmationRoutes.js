// routes/affirmationRoutes.js
const express = require('express');
const router = express.Router();
const { getAffirmation } = require('../controllers/affirmationController');

// GET /api/affirmation — Get a random positive affirmation
router.get('/', getAffirmation);

module.exports = router;
