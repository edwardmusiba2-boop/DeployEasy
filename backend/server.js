const express = require('express');
const cors = require('cors');
require('dotenv').config();

const tutorialRoutes = require('./routes/tutorialRoutes');
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const projectSubmissionRoutes = require('./routes/projectSubmissionRoutes');


const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.use('/api/tutorials', tutorialRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectSubmissionRoutes);

// Basic API route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to DeployEasy API',
        status: 'Running'
    });
});

// PostgreSQL connection test
app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT NOW() AS server_time, current_database() AS database_name'
        );

        res.status(200).json({
            success: true,
            message: 'Backend and database are connected successfully.',
            database: result.rows[0].database_name,
            serverTime: result.rows[0].server_time
        });

    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed.'
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`DeployEasy server is running on port ${PORT}`);
});