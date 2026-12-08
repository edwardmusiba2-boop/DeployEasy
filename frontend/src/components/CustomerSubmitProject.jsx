
import { useState } from 'react';
import '../styles/CustomerSubmitProject.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const MAX_FILE_SIZE = 50 * 1024 * 1024;

const CustomerSubmitProject = () => {
    const [formData, setFormData] = useState({
        projectName: '',
        projectDescription: '',
        projectType: '',
        technologies: '',
        gitInitialized: 'false',
        githubUsername: '',
        githubRepositoryUrl: ''
    });

    const [frontendZip, setFrontendZip] = useState(null);
    const [backendZip, setBackendZip] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    const validateZip = (file) => {
        if (!file) return '';

        if (!file.name.toLowerCase().endsWith('.zip')) {
            return 'Only ZIP files are accepted.';
        }

        if (file.size > MAX_FILE_SIZE) {
            return 'Each ZIP file must not exceed 50 MB.';
        }

        return '';
    };

    const handleFileChange = (event, fileType) => {
        const file = event.target.files[0];

        setMessage('');
        setMessageType('');

        const validationError = validateZip(file);

        if (validationError) {
            setMessage(validationError);
            setMessageType('error');
            event.target.value = '';
            return;
        }

        if (fileType === 'frontend') {
            setFrontendZip(file || null);
        } else {
            setBackendZip(file || null);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage('');
        setMessageType('');

        if (!formData.projectName.trim()) {
            setMessage('Please enter your project name.');
            setMessageType('error');
            return;
        }

        if (!formData.projectType) {
            setMessage('Please select a project type.');
            setMessageType('error');
            return;
        }

        if (!formData.technologies.trim()) {
            setMessage('Please enter the technologies used.');
            setMessageType('error');
            return;
        }

        if (!frontendZip && !backendZip) {
            setMessage('Please upload at least one project ZIP file.');
            setMessageType('error');
            return;
        }

        if (formData.gitInitialized === 'true') {
            if (
                !formData.githubUsername.trim() ||
                !formData.githubRepositoryUrl.trim()
            ) {
                setMessage('Please provide your GitHub username and repository URL.');
                setMessageType('error');
                return;
            }

            try {
                const repositoryUrl = new URL(
                    formData.githubRepositoryUrl.trim()
                );

                if (
                    repositoryUrl.hostname !== 'github.com' &&
                    repositoryUrl.hostname !== 'www.github.com'
                ) {
                    throw new Error('Invalid GitHub URL.');
                }
            } catch {
                setMessage('Please enter a valid GitHub repository URL.');
                setMessageType('error');
                return;
            }
        }

        const token = sessionStorage.getItem('token');

        if (!token) {
            setMessage('Your session has expired. Please sign in again.');
            setMessageType('error');
            return;
        }

        const submissionData = new FormData();

        submissionData.append('projectName', formData.projectName.trim());
        submissionData.append(
            'projectDescription',
            formData.projectDescription.trim()
        );
        submissionData.append('projectType', formData.projectType);
        submissionData.append('technologies', formData.technologies.trim());
        submissionData.append('gitInitialized', formData.gitInitialized);

        if (formData.gitInitialized === 'true') {
            submissionData.append(
                'githubUsername',
                formData.githubUsername.trim()
            );
            submissionData.append(
                'githubRepositoryUrl',
                formData.githubRepositoryUrl.trim()
            );
        }

        if (frontendZip) {
            submissionData.append('frontendZip', frontendZip);
        }

        if (backendZip) {
            submissionData.append('backendZip', backendZip);
        }

        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/api/projects`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`
                },
                body: submissionData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Project submission failed.'
                );
            }

            setMessage(
                `${data.message} Your project is now awaiting admin review.`
            );
            setMessageType('success');

            setFormData({
                projectName: '',
                projectDescription: '',
                projectType: '',
                technologies: '',
                gitInitialized: 'false',
                githubUsername: '',
                githubRepositoryUrl: ''
            });

            setFrontendZip(null);
            setBackendZip(null);

            event.target.reset();
        } catch (error) {
            setMessage(
                error.message || 'Unable to submit your project. Please try again.'
            );
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="customer-submit-project">
            <div className="submit-project-heading">
                <span className="dashboard-eyebrow">
                    DEPLOYMENT ASSISTANCE
                </span>
                <h1>Submit Your Project</h1>
                <p>
                    Provide your project details and upload your source code.
                    Our admin team will review your submission.
                </p>
            </div>

            <form className="project-submission-form" onSubmit={handleSubmit}>
                {message && (
                    <div className={`submission-message ${messageType}`}>
                        {message}
                    </div>
                )}

                <div className="submission-form-section">
                    <h2>Project Information</h2>
                    <p>Tell us about the application you want to deploy.</p>

                    <div className="submission-field">
                        <label htmlFor="projectName">Project Name *</label>
                        <input
                            id="projectName"
                            name="projectName"
                            type="text"
                            value={formData.projectName}
                            onChange={handleChange}
                            placeholder="e.g. My Portfolio Website"
                            required
                        />
                    </div>

                    <div className="submission-field">
                        <label htmlFor="projectDescription">
                            Project Description
                        </label>
                        <textarea
                            id="projectDescription"
                            name="projectDescription"
                            value={formData.projectDescription}
                            onChange={handleChange}
                            placeholder="Briefly explain what your project does..."
                            rows="4"
                        />
                    </div>

                    <div className="submission-field">
                        <label htmlFor="projectType">Project Type *</label>
                        <select
                            id="projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select project type</option>
                            <option value="website">Website</option>
                            <option value="application">Application</option>
                            <option value="both">Website and Application</option>
                        </select>
                    </div>

                    <div className="submission-field">
                        <label htmlFor="technologies">
                            Technologies Used *
                        </label>
                        <input
                            id="technologies"
                            name="technologies"
                            type="text"
                            value={formData.technologies}
                            onChange={handleChange}
                            placeholder="e.g. React, Node.js, PostgreSQL"
                            required
                        />
                        <span className="field-hint">
                            Separate technologies using commas.
                        </span>
                    </div>
                </div>

                <div className="submission-form-section">
                    <h2>GitHub Information</h2>
                    <p>Tell us whether your project is connected to GitHub.</p>

                    <div className="submission-field">
                        <label htmlFor="gitInitialized">
                            Have you initialized Git for this project? *
                        </label>
                        <select
                            id="gitInitialized"
                            name="gitInitialized"
                            value={formData.gitInitialized}
                            onChange={handleChange}
                        >
                            <option value="false">No</option>
                            <option value="true">Yes</option>
                        </select>
                    </div>

                    {formData.gitInitialized === 'true' && (
                        <div className="github-fields">
                            <div className="submission-field">
                                <label htmlFor="githubUsername">
                                    GitHub Username *
                                </label>
                                <input
                                    id="githubUsername"
                                    name="githubUsername"
                                    type="text"
                                    value={formData.githubUsername}
                                    onChange={handleChange}
                                    placeholder="Your GitHub username"
                                    required
                                />
                            </div>

                            <div className="submission-field">
                                <label htmlFor="githubRepositoryUrl">
                                    GitHub Repository URL *
                                </label>
                                <input
                                    id="githubRepositoryUrl"
                                    name="githubRepositoryUrl"
                                    type="url"
                                    value={formData.githubRepositoryUrl}
                                    onChange={handleChange}
                                    placeholder="https://github.com/username/repository"
                                    required
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="submission-form-section">
                    <h2>Upload Project Files</h2>
                    <p>
                        Upload your frontend ZIP, backend ZIP, or both.
                        Each file must be no larger than 50 MB.
                    </p>

                    <div className="submission-upload-grid">
                        <div className="submission-field">
                            <label htmlFor="frontendZip">
                                Frontend Project
                            </label>
                            <input
                                id="frontendZip"
                                type="file"
                                accept=".zip,application/zip"
                                onChange={(event) =>
                                    handleFileChange(event, 'frontend')
                                }
                            />
                            <span className="field-hint">
                                {frontendZip
                                    ? frontendZip.name
                                    : 'Optional ZIP file'}
                            </span>
                        </div>

                        <div className="submission-field">
                            <label htmlFor="backendZip">
                                Backend Project
                            </label>
                            <input
                                id="backendZip"
                                type="file"
                                accept=".zip,application/zip"
                                onChange={(event) =>
                                    handleFileChange(event, 'backend')
                                }
                            />
                            <span className="field-hint">
                                {backendZip
                                    ? backendZip.name
                                    : 'Optional ZIP file'}
                            </span>
                        </div>
                    </div>

                    <div className="upload-notice">
                        At least one project ZIP file is required. Do not
                        include passwords, API keys, or other secrets in your
                        uploaded source code.
                    </div>
                </div>

                <div className="submission-form-footer">
                    <span>* Required fields</span>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Project'}
                    </button>
                </div>
            </form>
        </section>
    );
};

export default CustomerSubmitProject;
