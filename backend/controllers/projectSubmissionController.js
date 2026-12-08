
const pool = require('../config/db');
const fs = require('fs/promises');
const path = require('path');

const removeUploadedFiles = async (files) => {
    await Promise.all(
        files.map(file =>
            fs.unlink(file.path).catch(() => {})
        )
    );
};

const createProjectSubmission = async (req, res) => {
    const uploadedFiles = Object.values(req.files || {}).flat();

    try {
        const {
            projectName,
            projectDescription,
            projectType,
            technologies,
            gitInitialized,
            githubUsername,
            githubRepositoryUrl
        } = req.body;

        // Validate required project information.
        if (
            !projectName ||
            !projectType ||
            !technologies ||
            gitInitialized === undefined
        ) {
            await removeUploadedFiles(uploadedFiles);

            return res.status(400).json({
                success: false,
                message: 'Project name, project type, technologies and Git status are required.'
            });
        }

        if (!['website', 'application', 'both'].includes(projectType)) {
            await removeUploadedFiles(uploadedFiles);

            return res.status(400).json({
                success: false,
                message: 'Invalid project type.'
            });
        }

        const isGitInitialized =
            gitInitialized === 'true';

        if (
            gitInitialized !== 'true' &&
            gitInitialized !== 'false'
        ) {
            await removeUploadedFiles(uploadedFiles);

            return res.status(400).json({
                success: false,
                message: 'Git initialized must be true or false.'
            });
        }

        if (
            isGitInitialized &&
            (!githubUsername?.trim() || !githubRepositoryUrl?.trim())
        ) {
            await removeUploadedFiles(uploadedFiles);

            return res.status(400).json({
                success: false,
                message: 'GitHub username and repository URL are required when Git is initialized.'
            });
        }

        // At least one project ZIP file must be provided.
        const frontendFile = req.files?.frontendZip?.[0];
        const backendFile = req.files?.backendZip?.[0];

        if (!frontendFile && !backendFile) {
            return res.status(400).json({
                success: false,
                message: 'Upload at least one frontend or backend ZIP file.'
            });
        }

        // Store relative paths instead of absolute server paths.
        const frontendZipPath = frontendFile
            ? path.posix.join('uploads', 'projects', frontendFile.filename)
            : null;

        const backendZipPath = backendFile
            ? path.posix.join('uploads', 'projects', backendFile.filename)
            : null;

        const result = await pool.query(
            `INSERT INTO project_submissions (
                user_id,
                project_name,
                project_description,
                project_type,
                technologies,
                git_initialized,
                github_username,
                github_repository_url,
                frontend_zip_path,
                backend_zip_path
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING
                project_id,
                project_name,
                project_type,
                admin_status,
                submitted_at`,
            [
                req.user.user_id,
                projectName.trim(),
                projectDescription?.trim() || null,
                projectType,
                technologies.trim(),
                isGitInitialized,
                isGitInitialized ? githubUsername.trim() : null,
                isGitInitialized ? githubRepositoryUrl.trim() : null,
                frontendZipPath,
                backendZipPath
            ]
        );

        return res.status(201).json({
            success: true,
            message: 'Project submitted successfully for hosting assistance.',
            project: result.rows[0]
        });

    } catch (error) {
        console.error('Project submission error:', error.message);

        await removeUploadedFiles(uploadedFiles);

        return res.status(500).json({
            success: false,
            message: 'Unable to submit your project. Please try again.'
        });
    }
};

const getMySubmissions = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                project_id,
                project_name,
                project_description,
                project_type,
                technologies,
                CASE
                    WHEN admin_status IN ('pending', 'received', 'processing')
                        THEN 'Pending'
                    WHEN admin_status = 'hosted'
                        THEN 'Hosted'
                    WHEN admin_status = 'rejected'
                        THEN 'Rejected'
                END AS status,
                customer_feedback,
                hosted_url,
                submitted_at,
                updated_at,
                completed_at
             FROM project_submissions
             WHERE user_id = $1
             ORDER BY submitted_at DESC`,
            [req.user.user_id]
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            projects: result.rows
        });

    } catch (error) {
        console.error('Error retrieving customer projects:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve your project submissions.'
        });
    }
};


const getAllSubmissions = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT
                p.project_id,
                p.project_name,
                p.project_description,
                p.project_type,
                p.technologies,
                p.git_initialized,
                p.github_username,
                p.github_repository_url,
                p.frontend_zip_path,
                p.backend_zip_path,
                p.admin_status,
                p.admin_notes,
                p.customer_feedback,
                p.hosted_url,
                p.submitted_at,
                p.updated_at,
                p.completed_at,
                u.user_id,
                u.full_name AS customer_name,
                u.email AS customer_email
             FROM project_submissions p
             INNER JOIN users u
                ON p.user_id = u.user_id
             ORDER BY p.submitted_at DESC`
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            projects: result.rows
        });

    } catch (error) {
        console.error('Error retrieving all projects:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve project submissions.'
        });
    }
};


const downloadProjectFile = async (req, res) => {
    try {
        const projectId = Number(req.params.projectId);
        const { fileType } = req.params;

        // Validate project ID.
        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID.'
            });
        }

        // Accept only the two supported file types.
        if (!['frontend', 'backend'].includes(fileType)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project file type.'
            });
        }

        const result = await pool.query(
            `SELECT
                project_id,
                project_name,
                frontend_zip_path,
                backend_zip_path
             FROM project_submissions
             WHERE project_id = $1`,
            [projectId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Project submission not found.'
            });
        }

        const project = result.rows[0];

        const storedPath = fileType === 'frontend'
            ? project.frontend_zip_path
            : project.backend_zip_path;

        if (!storedPath) {
            return res.status(404).json({
                success: false,
                message: `No ${fileType} ZIP file was uploaded for this project.`
            });
        }

        // Resolve the file inside the designated upload directory.
        const uploadDirectory = path.resolve(
            __dirname,
            '../uploads/projects'
        );

        const filePath = path.resolve(
            uploadDirectory,
            path.basename(storedPath)
        );

        // Ensure the resolved path remains inside the upload directory.
        if (path.dirname(filePath) !== uploadDirectory) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project file path.'
            });
        }

        // Confirm that the file exists and is a regular file.
        const fileStats = await fs.stat(filePath);

        if (!fileStats.isFile()) {
            return res.status(404).json({
                success: false,
                message: 'Project ZIP file not found.'
            });
        }

        const downloadName = `${fileType}-project-${projectId}.zip`;

        return res.download(filePath, downloadName, (error) => {
            if (error && !res.headersSent) {
                console.error('Project file download error:', error.message);

                res.status(500).json({
                    success: false,
                    message: 'Unable to download the project file.'
                });
            }
        });

    } catch (error) {
        if (error.code === 'ENOENT') {
            return res.status(404).json({
                success: false,
                message: 'Project ZIP file not found on the server.'
            });
        }

        console.error('Project file download error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to download the project file.'
        });
    }
};


const updateProjectSubmission = async (req, res) => {
    try {
        const projectId = Number(req.params.projectId);

        const {
            adminStatus,
            adminNotes,
            customerFeedback,
            hostedUrl
        } = req.body;

        // Validate project ID.
        if (!Number.isInteger(projectId) || projectId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid project ID.'
            });
        }

        // Validate the deployment status.
        const allowedStatuses = [
            'received',
            'processing',
            'hosted',
            'rejected'
        ];

        if (!allowedStatuses.includes(adminStatus)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid deployment status.'
            });
        }

        // A hosting URL is required when a project is marked as hosted.
        if (adminStatus === 'hosted' && !hostedUrl?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'A hosting URL is required when marking a project as hosted.'
            });
        }

        // Validate the hosting URL when provided.
        if (hostedUrl?.trim()) {
            try {
                const parsedUrl = new URL(hostedUrl.trim());

                if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
                    throw new Error('Invalid protocol.');
                }
            } catch (error) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide a valid HTTP or HTTPS hosting URL.'
                });
            }
        }

        // Require an explanation when rejecting a project.
        if (
            adminStatus === 'rejected' &&
            !customerFeedback?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Provide feedback explaining why the project was rejected.'
            });
        }

        const result = await pool.query(
            `UPDATE project_submissions
                SET
                    admin_status = $1::VARCHAR(30),
                    admin_id = $2,
                    admin_notes = COALESCE($3, admin_notes),
                    customer_feedback = COALESCE($4, customer_feedback),
                    hosted_url = COALESCE($5, hosted_url),
                    updated_at = CURRENT_TIMESTAMP,
                    completed_at = CASE
                        WHEN $1::VARCHAR(30) IN ('hosted', 'rejected')
                            THEN CURRENT_TIMESTAMP
                        ELSE NULL
                    END
                WHERE project_id = $6
                RETURNING
                    project_id,
                    project_name,
                    admin_status,
                    admin_notes,
                    customer_feedback,
                    hosted_url,
                    updated_at,
                    completed_at
                `,
            [
                adminStatus,
                req.user.user_id,
                adminNotes?.trim() || null,
                customerFeedback?.trim() || null,
                hostedUrl?.trim() || null,
                projectId
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Project submission not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Project submission updated successfully.',
            project: result.rows[0]
        });

    } catch (error) {
        console.error('Project update error:', error.message);

        return res.status(500).json({
            success: false,
            message: 'Unable to update the project submission.'
        });
    }
};


module.exports = {
    createProjectSubmission,
    getMySubmissions,
    getAllSubmissions,
    downloadProjectFile,
    updateProjectSubmission
};
