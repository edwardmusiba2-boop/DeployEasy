
import { useEffect, useState } from 'react';
import {
    FolderOpen,
    UserRound,
    Mail,
    CalendarDays,
    Code2,
    GitBranch,
    FileArchive,
    CheckCircle2,
    AlertCircle,
    RefreshCw,
    ExternalLink,
    Save,
    Globe,
    ClipboardList,
    LoaderCircle,
    Clock,
    XCircle,
    Download,
} from 'lucide-react';

import '../styles/AdminSubmittedProjects.css';

const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5000';

const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleDateString(undefined, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
};

const formatStatus = (status) => {
    if (!status) return 'Pending';

    return status.charAt(0).toUpperCase() + status.slice(1);
};

// Displays an icon according to the project's deployment status.
const StatusIcon = ({ status }) => {
    const icons = {
        pending: Clock,
        received: FolderOpen,
        processing: RefreshCw,
        hosted: CheckCircle2,
        rejected: XCircle,
    };

    const Icon = icons[status] || Clock;

    return <Icon size={15} />;
};

// Individual submitted project card.
const ProjectCard = ({ project, onUpdate }) => {
    const [adminStatus, setAdminStatus] = useState(
        project.admin_status || 'pending'
    );

    const [adminNotes, setAdminNotes] = useState(
        project.admin_notes || ''
    );

    const [customerFeedback, setCustomerFeedback] = useState(
        project.customer_feedback || ''
    );

    const [hostedUrl, setHostedUrl] = useState(
        project.hosted_url || ''
    );

    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const [downloading, setDownloading] = useState('');
const [downloadError, setDownloadError] = useState('');

const handleDownload = async (fileType) => {
    try {
        setDownloadError('');
        setDownloading(fileType);

        const token = sessionStorage.getItem('token');

        if (!token) {
            throw new Error(
                'Your session has expired. Please log in again.'
            );
        }

        const response = await fetch(
            `${API_URL}/api/projects/${project.project_id}/files/${fileType}`,
            {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );

        if (!response.ok) {
            let errorMessage = 'Unable to download the project file.';

            try {
                const data = await response.json();
                errorMessage = data.message || errorMessage;
            } catch {
                // Keep the default error message.
            }

            throw new Error(errorMessage);
        }

        const blob = await response.blob();
        const downloadUrl = window.URL.createObjectURL(blob);

        const link = document.createElement('a');

        link.href = downloadUrl;
        link.download = `${fileType}-project-${project.project_id}.zip`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(downloadUrl);

    } catch (err) {
        setDownloadError(
            err.message || 'Unable to download this file.'
        );
    } finally {
        setDownloading('');
    }
};

    // Update project deployment information.
    const handleUpdate = async (event) => {
        event.preventDefault();

        setMessage('');
        setError('');

        if (adminStatus === 'hosted' && !hostedUrl.trim()) {
            setError(
                'Enter the hosting URL before marking this project as hosted.'
            );
            return;
        }

        if (adminStatus === 'rejected' && !customerFeedback.trim()) {
            setError(
                'Provide feedback explaining why the project was rejected.'
            );
            return;
        }

        try {
            setSaving(true);

            const token = sessionStorage.getItem('token');

            if (!token) {
                throw new Error(
                    'Your session has expired. Please log in again.'
                );
            }

            const response = await fetch(
                `${API_URL}/api/projects/${project.project_id}/status`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        adminStatus,
                        adminNotes,
                        customerFeedback,
                        hostedUrl,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to update this project.'
                );
            }

            setMessage(
                data.message || 'Project updated successfully.'
            );

            await onUpdate();
        } catch (err) {
            setError(err.message || 'Something went wrong.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <article className="admin-project-card">

            {/* Project heading and status */}
            <div className="admin-project-card-header">
                <div className="admin-project-title">
                    <h3>{project.project_name}</h3>

                    <span className="admin-project-type">
                        {project.project_type}
                    </span>
                </div>

                <span
                    className={`admin-project-status ${
                        project.admin_status || 'pending'
                    }`}
                >
                    <StatusIcon status={project.admin_status} />
                    {formatStatus(project.admin_status)}
                </span>
            </div>

            {/* Customer information */}
            <div className="admin-customer-details">

                <div>
                    <UserRound size={17} />

                    <div>
                        <span>Customer</span>
                        <strong>
                            {project.customer_name || 'Not available'}
                        </strong>
                    </div>
                </div>

                <div>
                    <Mail size={17} />

                    <div>
                        <span>Email Address</span>
                        <strong>
                            {project.customer_email || 'Not available'}
                        </strong>
                    </div>
                </div>

                <div>
                    <CalendarDays size={17} />

                    <div>
                        <span>Submitted On</span>
                        <strong>
                            {formatDate(project.submitted_at)}
                        </strong>
                    </div>
                </div>

            </div>

            {/* Project description */}
            <div className="admin-project-description">
                <h4>
                    <ClipboardList size={17} />
                    Project Description
                </h4>

                <p>
                    {project.project_description ||
                        'No project description provided.'}
                </p>
            </div>

            {/* Technologies */}
            <div className="admin-project-technologies">
                <span>
                    <Code2 size={17} />
                    Technologies
                </span>

                <strong>
                    {project.technologies || 'Not specified'}
                </strong>
            </div>

            {/* GitHub information */}
            <div className="admin-project-github">
                <h4>
                    <GitBranch size={18} />
                    GitHub Information
                </h4>

                {project.git_initialized ? (
                    <>
                        <p>
                            Username:{' '}
                            {project.github_username || 'Not available'}
                        </p>

                        {project.github_repository_url && (
                            <a
                                href={project.github_repository_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View GitHub Repository
                                <ExternalLink size={14} />
                            </a>
                        )}
                    </>
                ) : (
                    <p>
                        Git was not initialized for this project.
                    </p>
                )}
            </div>

                {/* Uploaded source files */}
                <div className="admin-project-files">
                    <h4>
                        <FileArchive size={18} />
                        Submitted Source Files
                    </h4>

                    <div className="admin-file-list">

                        {/* Frontend ZIP */}
                        <div className="admin-file-item">
                            <span>
                                <FileArchive size={17} />
                                Frontend ZIP
                            </span>

                            {project.frontend_zip_path ? (
                                <button
                                    type="button"
                                    className="admin-file-download"
                                    onClick={() => handleDownload('frontend')}
                                    disabled={Boolean(downloading)}
                                >
                                    {downloading === 'frontend' ? (
                                        <>
                                            <LoaderCircle
                                                size={15}
                                                className="spinning"
                                            />
                                            Downloading...
                                        </>
                                    ) : (
                                        <>
                                            <Download size={15} />
                                            Download
                                        </>
                                    )}
                                </button>
                            ) : (
                                <strong className="admin-file-unavailable">
                                    Not provided
                                </strong>
                            )}
                        </div>

                        {/* Backend ZIP */}
                        <div className="admin-file-item">
                            <span>
                                <FileArchive size={17} />
                                Backend ZIP
                            </span>

                            {project.backend_zip_path ? (
                                <button
                                    type="button"
                                    className="admin-file-download"
                                    onClick={() => handleDownload('backend')}
                                    disabled={Boolean(downloading)}
                                >
                                    {downloading === 'backend' ? (
                                        <>
                                            <LoaderCircle
                                                size={15}
                                                className="spinning"
                                            />
                                            Downloading...
                                        </>
                                    ) : (
                                        <>
                                            <Download size={15} />
                                            Download
                                        </>
                                    )}
                                </button>
                            ) : (
                                <strong className="admin-file-unavailable">
                                    Not provided
                                </strong>
                            )}
                        </div>

                    </div>

                    {downloadError && (
                        <div className="admin-update-message error">
                            <AlertCircle size={17} />
                            <span>{downloadError}</span>
                        </div>
                    )}
                </div>

            {/* Deployment management form */}
            <form
                className="admin-project-update-form"
                onSubmit={handleUpdate}
            >
                <h4>
                    <Globe size={18} />
                    Manage Deployment
                </h4>

                <div className="admin-form-field">
                    <label htmlFor={`status-${project.project_id}`}>
                        Deployment Status
                    </label>

                    <select
                        id={`status-${project.project_id}`}
                        value={adminStatus}
                        onChange={(event) =>
                            setAdminStatus(event.target.value)
                        }
                    >
                        <option value="received">Received</option>
                        <option value="processing">Processing</option>
                        <option value="hosted">Hosted</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>

                <div className="admin-form-field">
                    <label htmlFor={`notes-${project.project_id}`}>
                        Internal Admin Notes
                    </label>

                    <textarea
                        id={`notes-${project.project_id}`}
                        rows="3"
                        value={adminNotes}
                        onChange={(event) =>
                            setAdminNotes(event.target.value)
                        }
                        placeholder="Write internal notes about this project..."
                    />
                </div>

                <div className="admin-form-field">
                    <label htmlFor={`feedback-${project.project_id}`}>
                        Customer Feedback
                    </label>

                    <textarea
                        id={`feedback-${project.project_id}`}
                        rows="3"
                        value={customerFeedback}
                        onChange={(event) =>
                            setCustomerFeedback(event.target.value)
                        }
                        placeholder="Write feedback that the customer can see..."
                    />
                </div>

                <div className="admin-form-field">
                    <label htmlFor={`url-${project.project_id}`}>
                        Hosted Project URL
                    </label>

                    <input
                        id={`url-${project.project_id}`}
                        type="url"
                        value={hostedUrl}
                        onChange={(event) =>
                            setHostedUrl(event.target.value)
                        }
                        placeholder="https://example.com"
                    />
                </div>

                {/* Error message */}
                {error && (
                    <div className="admin-update-message error">
                        <AlertCircle size={17} />
                        <span>{error}</span>
                    </div>
                )}

                {/* Success message */}
                {message && (
                    <div className="admin-update-message success">
                        <CheckCircle2 size={17} />
                        <span>{message}</span>
                    </div>
                )}

                <button
                    type="submit"
                    className="admin-update-button"
                    disabled={saving}
                >
                    {saving ? (
                        <>
                            <LoaderCircle
                                size={17}
                                className="spinning"
                            />
                            Saving Changes...
                        </>
                    ) : (
                        <>
                            <Save size={17} />
                            Save Changes
                        </>
                    )}
                </button>

            </form>

        </article>
    );
};

// Main submitted projects component.
const AdminSubmittedProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Retrieve all customer project submissions.
    const fetchProjects = async () => {
        try {
            setError('');

            const token = sessionStorage.getItem('token');

            if (!token) {
                throw new Error(
                    'Your session has expired. Please log in again.'
                );
            }

            const response = await fetch(
                `${API_URL}/api/projects/admin`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    'Unable to retrieve project submissions.'
                );
            }

            setProjects(data.projects || []);

        } catch (err) {
            setError(
                err.message || 'Something went wrong.'
            );
        } finally {
            setLoading(false);
        }
    };

    // Load submissions when the component mounts.
    useEffect(() => {
        Promise.resolve().then(() => {
            fetchProjects();
        });
    }, []);

    // Loading state.
    if (loading) {
        return (
            <div className="admin-projects-state">
                <div className="admin-projects-loader"></div>
                <p>Loading project submissions...</p>
            </div>
        );
    }

    return (
        <div className="admin-submitted-projects">

            {/* Page heading */}
            <div className="admin-projects-heading">
                <div>
                    <h2>Submitted Projects</h2>

                    <p>
                        Review customer projects and manage their
                        deployment progress.
                    </p>
                </div>

                <div className="admin-projects-count">
                    <strong>{projects.length}</strong>

                    <span>
                        {projects.length === 1
                            ? 'Submission'
                            : 'Submissions'}
                    </span>
                </div>
            </div>

            {/* Loading error */}
            {error && (
                <div className="admin-projects-error">
                    <AlertCircle size={20} />

                    <div>
                        <strong>Unable to load projects</strong>
                        <p>{error}</p>

                        <button onClick={fetchProjects}>
                            <RefreshCw size={15} />
                            Try Again
                        </button>
                    </div>
                </div>
            )}

            {/* Empty state */}
            {!error && projects.length === 0 && (
                <div className="admin-projects-empty">
                    <FolderOpen size={42} />

                    <h3>No project submissions yet</h3>

                    <p>
                        Customer project submissions will appear here.
                    </p>
                </div>
            )}

            {/* Project submissions */}
            {!error && projects.length > 0 && (
                <div className="admin-projects-list">
                    {projects.map((project) => (
                        <ProjectCard
                            key={`${project.project_id}-${project.updated_at}`}
                            project={project}
                            onUpdate={fetchProjects}
                        />
                    ))}
                </div>
            )}

        </div>
    );
};

export default AdminSubmittedProjects;
