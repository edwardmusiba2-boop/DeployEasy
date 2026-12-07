const pool = require('../config/db');

// Retrieve all published tutorials for customers
const getAllTutorials = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                tutorial_id,
                title,
                description,
                technology,
                content,
                created_at,
                updated_at
             FROM tutorials
             WHERE is_published = TRUE
             ORDER BY tutorial_id ASC`
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            tutorials: result.rows
        });

    } catch (error) {
        console.error('Error retrieving tutorials:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve tutorials.'
        });
    }
};

const createTutorial = async (req, res) => {
    try {
        const {
            title,
            description,
            technology,
            content
        } = req.body;

        // Validate required fields
        if (
            !title?.trim() ||
            !technology?.trim() ||
            !content?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Title, technology and content are required.'
            });
        }

        // Validate database field lengths
        if (title.trim().length > 200) {
            return res.status(400).json({
                success: false,
                message: 'Tutorial title cannot exceed 200 characters.'
            });
        }

        if (technology.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Technology cannot exceed 100 characters.'
            });
        }

        const result = await pool.query(
            `INSERT INTO tutorials (
                title,
                description,
                technology,
                content,
                is_published
            )
            VALUES ($1, $2, $3, $4, FALSE)
            RETURNING *`,
            [
                title.trim(),
                description?.trim() || null,
                technology.trim(),
                content.trim()
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Tutorial created successfully as an unpublished draft.',
            tutorial: result.rows[0]
        });

    } catch (error) {
        console.error('Tutorial creation error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to create tutorial.'
        });
    }
};

// Retrieve all tutorials for administrator management
const getAllTutorialsForAdmin = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                tutorial_id,
                title,
                description,
                technology,
                content,
                is_published,
                created_at,
                updated_at
             FROM tutorials
             ORDER BY tutorial_id ASC`
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            tutorials: result.rows
        });

    } catch (error) {
        console.error(
            'Error retrieving tutorials for administrator:',
            error.message
        );

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve tutorials.'
        });
    }
};

// Update an existing tutorial (Administrator)
const updateTutorial = async (req, res) => {
    try {
        const tutorialId = Number(req.params.tutorialId);

        const {
            title,
            description,
            technology,
            content
        } = req.body;

        if (!Number.isInteger(tutorialId) || tutorialId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid tutorial ID.'
            });
        }

        if (
            !title?.trim() ||
            !technology?.trim() ||
            !content?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Title, technology and content are required.'
            });
        }

        if (title.trim().length > 200) {
            return res.status(400).json({
                success: false,
                message: 'Tutorial title cannot exceed 200 characters.'
            });
        }

        if (technology.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Technology cannot exceed 100 characters.'
            });
        }

        const result = await pool.query(
            `UPDATE tutorials
             SET
                title = $1,
                description = $2,
                technology = $3,
                content = $4,
                updated_at = CURRENT_TIMESTAMP
             WHERE tutorial_id = $5
             RETURNING *`,
            [
                title.trim(),
                description?.trim() || null,
                technology.trim(),
                content.trim(),
                tutorialId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Tutorial not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Tutorial updated successfully.',
            tutorial: result.rows[0]
        });

    } catch (error) {
        console.error('Tutorial update error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to update tutorial.'
        });
    }
};

// Publish or unpublish a tutorial (Administrator)
const toggleTutorialPublication = async (req, res) => {
    try {
        const tutorialId = Number(req.params.tutorialId);
        const { isPublished } = req.body;

        if (!Number.isInteger(tutorialId) || tutorialId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid tutorial ID.'
            });
        }

        if (typeof isPublished !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'isPublished must be true or false.'
            });
        }

        const result = await pool.query(
            `UPDATE tutorials
             SET
                is_published = $1,
                updated_at = CURRENT_TIMESTAMP
             WHERE tutorial_id = $2
             RETURNING tutorial_id, title, is_published, updated_at`,
            [isPublished, tutorialId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Tutorial not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: isPublished
                ? 'Tutorial published successfully.'
                : 'Tutorial unpublished successfully.',
            tutorial: result.rows[0]
        });

    } catch (error) {
        console.error('Tutorial publication error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to update tutorial publication status.'
        });
    }
};

module.exports = {
    getAllTutorials,
    createTutorial,
    getAllTutorialsForAdmin,
    updateTutorial,
    toggleTutorialPublication
};
