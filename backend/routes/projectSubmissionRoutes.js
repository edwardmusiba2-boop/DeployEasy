
const express = require('express');

const router = express.Router();

const {
    authenticateUser,
    authorizeRoles
} = require('../middleware/authMiddleware');

const projectUpload = require('../middleware/uploadMiddleware');

const {
    createProjectSubmission, 
    getMySubmissions,
    getAllSubmissions,
    updateProjectSubmission
} = require('../controllers/projectSubmissionController');

// Customer submits a project for hosting assistance.
router.post(
    '/',
    authenticateUser,
    authorizeRoles('customer'),
    projectUpload,
    createProjectSubmission
);

// Customer views their own project submissions.
router.get(
    '/my',
    authenticateUser,
    authorizeRoles('customer'),
    getMySubmissions
);

// Administrator views all customer project submissions.
router.get(
    '/admin',
    authenticateUser,
    authorizeRoles('admin'),
    getAllSubmissions
);

// Administrator updates a project submission.
router.patch(
    '/:projectId/status',
    authenticateUser,
    authorizeRoles('admin'),
    updateProjectSubmission
);

module.exports = router;
