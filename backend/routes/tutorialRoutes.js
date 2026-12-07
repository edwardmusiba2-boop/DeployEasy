const express = require('express');

const router = express.Router();

const {
    getAllTutorials,
    createTutorial,
    getAllTutorialsForAdmin,
    updateTutorial,
    toggleTutorialPublication
} = require('../controllers/tutorialController');

const {
    authenticateUser,
    authorizeRoles
} = require('../middleware/authMiddleware');

// GET /api/tutorials
router.get('/', getAllTutorials);

router.get(
    '/admin',
    authenticateUser,
    authorizeRoles('admin'),
    getAllTutorialsForAdmin
);

// Only administrators can update tutorials.
router.put(
    '/:tutorialId',
    authenticateUser,
    authorizeRoles('admin'),
    updateTutorial
);

// Only administrators can publish or unpublish tutorials.
router.patch(
    '/:tutorialId/publish',
    authenticateUser,
    authorizeRoles('admin'),
    toggleTutorialPublication
);

router.post(
    '/',
    authenticateUser,
    authorizeRoles('admin'),
    createTutorial
);

module.exports = router;
