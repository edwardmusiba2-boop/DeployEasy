
const express = require('express');

const router = express.Router();

const {
    getAllTutorials
} = require('../controllers/tutorialController');

// GET /api/tutorials
router.get('/', getAllTutorials);

module.exports = router;
