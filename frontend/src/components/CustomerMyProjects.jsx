
import { useEffect, useState } from 'react';
import '../styles/CustomerMyProjects.css';

const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5000';

const CustomerMyProjects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const token = sessionStorage.getItem('token');

                if (!token) {
                    setError('Your session has expired. Please log in again.');
                    return;
                }

                const response = await fetch(
                    `${API_URL}/api/projects/my`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Failed to retrieve your projects.'
                    );
                }

                setProjects(data.projects || []);
            } catch (err) {
                setError(err.message || 'Something went wrong.');
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    const getStatus = (status) => {
        switch (status?.toLowerCase()) {
            case 'hosted':
                return 'Hosted';

            case 'rejected':
                return 'Rejected';

            case 'pending':
            case 'received':
            case 'processing':
                return 'Pending';

            default:
                return status || 'Pending';
        }
    };

    const formatDate = (date) => {
        if (!date) return 'Not available';

        return new Date(date).toLocaleDateString(undefined, {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    if (loading) {
        return (
            <div className="customer-projects">
                <div className="projects-state">
                    <div className="projects-loader"></div>
                    <p>Loading your projects...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="customer-projects">
                <div className="projects-state projects-error">
                    <h3>Unable to load projects</h3>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="customer-projects">
            <div className="projects-heading">
                <div>
                    <h2>My Projects</h2>
                    <p>
                        Track your submitted projects and monitor their
                        deployment progress.
                    </p>
                </div>

                <div className="projects-total">
                    <span>{projects.length}</span>
                    <small>
                        {projects.length === 1 ? 'Project' : 'Projects'}
                    </small>
                </div>
            </div>

            {projects.length === 0 ? (
                <div className="projects-empty">
                    <div className="empty-project-icon">
                        <i className="fas fa-folder-open"></i>
                    </div>

                    <h3>No projects submitted yet</h3>

                    <p>
                        Projects you submit for deployment assistance will
                        appear here.
                    </p>
                </div>
            ) : (
                <div className="customer-project-list">
                    {projects.map((project) => {
                        const status = getStatus(project.status);

                        return (
                            <article
                                className="customer-project-card"
                                key={project.project_id}
                            >
                                <div className="project-card-top">
                                    <div className="project-card-title">
                                        <h3>{project.project_name}</h3>
                                        <span className="project-type">
                                            {project.project_type}
                                        </span>
                                    </div>

                                    <span
                                        className={`project-status ${status.toLowerCase()}`}
                                    >
                                        {status}
                                    </span>
                                </div>

                                {project.description && (
                                    <p className="project-description">
                                        {project.description}
                                    </p>
                                )}

                                <div className="project-information">
                                    <div className="project-info-item">
                                        <span>Technologies</span>
                                        <strong>
                                            {project.technologies || 'Not specified'}
                                        </strong>
                                    </div>

                                    <div className="project-info-item">
                                        <span>Submitted on</span>
                                        <strong>
                                            {formatDate(project.submitted_at)}
                                        </strong>
                                    </div>

                                    <div className="project-info-item">
                                        <span>Last updated</span>
                                        <strong>
                                            {formatDate(project.updated_at)}
                                        </strong>
                                    </div>
                                </div>

                                {project.customer_feedback && (
                                    <div className="project-feedback">
                                        <h4>Admin Feedback</h4>
                                        <p>{project.customer_feedback}</p>
                                    </div>
                                )}

                                {status === 'Hosted' && project.hosted_url && (
                                    <div className="project-hosted-link">
                                        <span>Your project is hosted:</span>
                                        <a
                                            href={project.hosted_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Visit Hosted Project
                                        </a>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default CustomerMyProjects;
