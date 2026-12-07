
const pool = require('../config/db');

// Retrieve all tutorials
const getAllTutorials = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM tutorials ORDER BY tutorial_id ASC'
        );

        res.status(200).json({
            success: true,
            count: result.rows.length,
            tutorials: result.rows
        });

    } catch (error) {
        console.error('Error retrieving tutorials:', error.message);

        res.status(500).json({
            success: false,
            message: 'Unable to retrieve tutorials.'
        });
    }
};

module.exports = {
    getAllTutorials
};
