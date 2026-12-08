
import { useEffect, useState } from 'react';
import {
    BookOpen,
    Pencil,
    Save,
    X,
    Eye,
    EyeOff,
    RefreshCw,
    AlertCircle,
    CheckCircle2,
    Clock,
    LoaderCircle,
    FileText,
    Code2,
} from 'lucide-react';

import '../styles/AdminManageTutorials.css';

const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:5000';

const emptyForm = {
    title: '',
    description: '',
    technology: '',
    content: '',
};

const AdminManageTutorials = () => {
    const [tutorials, setTutorials] = useState([]);
    const [formData, setFormData] = useState(emptyForm);

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [changingStatus, setChangingStatus] = useState(null);

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    // Retrieve the administrator's authentication token.
    const getToken = () => {
        const token = sessionStorage.getItem('token');

        if (!token) {
            throw new Error(
                'Your session has expired. Please log in again.'
            );
        }

        return token;
    };

    // Retrieve all tutorials, including unpublished drafts.
    const fetchTutorials = async () => {
        try {
            setError('');

            const response = await fetch(
                `${API_URL}/api/tutorials/admin`,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to retrieve tutorials.'
                );
            }

            if (!data.success || !Array.isArray(data.tutorials)) {
                throw new Error(
                    'The server returned an invalid tutorial response.'
                );
            }

            setTutorials(data.tutorials);

        } catch (err) {
            setError(
                err.message || 'Unable to retrieve tutorials.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => {
            fetchTutorials();
        });
    }, []);

    // Update form fields.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Clear the editor.
    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
        setError('');
        setMessage('');
    };

    // Load an existing tutorial into the editor.
    const handleEdit = (tutorial) => {
        setEditingId(tutorial.tutorial_id);

        setFormData({
            title: tutorial.title || '',
            description: tutorial.description || '',
            technology: tutorial.technology || '',
            content: tutorial.content || '',
        });

        setError('');
        setMessage('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    // Create or update a tutorial.
    const handleSubmit = async (event) => {
        event.preventDefault();

        setError('');
        setMessage('');

        if (
            !formData.title.trim() ||
            !formData.technology.trim() ||
            !formData.content.trim()
        ) {
            setError(
                'Title, technology and tutorial content are required.'
            );
            return;
        }

        if (formData.title.trim().length > 200) {
            setError('Tutorial title cannot exceed 200 characters.');
            return;
        }

        if (formData.technology.trim().length > 100) {
            setError('Technology cannot exceed 100 characters.');
            return;
        }

        try {
            setSaving(true);

            const token = getToken();

            const isEditing = editingId !== null;

            const endpoint = isEditing
                ? `${API_URL}/api/tutorials/${editingId}`
                : `${API_URL}/api/tutorials`;

            const response = await fetch(endpoint, {
                method: isEditing ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    title: formData.title.trim(),
                    description: formData.description.trim(),
                    technology: formData.technology.trim(),
                    content: formData.content.trim(),
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to save tutorial.'
                );
            }

            setMessage(
                data.message ||
                (isEditing
                    ? 'Tutorial updated successfully.'
                    : 'Tutorial created successfully as a draft.')
            );

            resetForm();

            await fetchTutorials();

        } catch (err) {
            setError(err.message || 'Unable to save tutorial.');
        } finally {
            setSaving(false);
        }
    };

    // Publish or unpublish a tutorial.
    const handlePublication = async (tutorial) => {
        try {
            setError('');
            setMessage('');

            setChangingStatus(tutorial.tutorial_id);

            const token = getToken();

            const newStatus = !tutorial.is_published;

            const response = await fetch(
                `${API_URL}/api/tutorials/${tutorial.tutorial_id}/publish`,
                {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        isPublished: newStatus,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to change publication status.'
                );
            }

            setMessage(
                data.message || 'Publication status updated successfully.'
            );

            await fetchTutorials();

        } catch (err) {
            setError(
                err.message || 'Unable to change publication status.'
            );
        } finally {
            setChangingStatus(null);
        }
    };

    const publishedCount = tutorials.filter(
        (tutorial) => tutorial.is_published
    ).length;

    const draftCount = tutorials.length - publishedCount;

    return (
        <section className="admin-manage-tutorials">

            {/* Page heading */}
            <div className="admin-tutorials-heading">
                <div>
                    <span className="dashboard-eyebrow">
                        LEARNING RESOURCES
                    </span>

                    <h2>Manage Tutorials</h2>

                    <p>
                        Create deployment guides, update existing content,
                        and control which tutorials customers can access.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-tutorial-refresh"
                    onClick={fetchTutorials}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {/* Tutorial statistics */}
            <div className="admin-tutorial-stats">

                <div className="admin-tutorial-stat">
                    <span className="admin-tutorial-stat-icon">
                        <BookOpen size={21} />
                    </span>

                    <div>
                        <span>Total Tutorials</span>
                        <strong>{tutorials.length}</strong>
                    </div>
                </div>

                <div className="admin-tutorial-stat">
                    <span className="admin-tutorial-stat-icon published">
                        <Eye size={21} />
                    </span>

                    <div>
                        <span>Published</span>
                        <strong>{publishedCount}</strong>
                    </div>
                </div>

                <div className="admin-tutorial-stat">
                    <span className="admin-tutorial-stat-icon draft">
                        <Clock size={21} />
                    </span>

                    <div>
                        <span>Drafts</span>
                        <strong>{draftCount}</strong>
                    </div>
                </div>

            </div>

            {/* Error message */}
            {error && (
                <div className="admin-tutorial-message error">
                    <AlertCircle size={18} />
                    <span>{error}</span>
                </div>
            )}

            {/* Success message */}
            {message && (
                <div className="admin-tutorial-message success">
                    <CheckCircle2 size={18} />
                    <span>{message}</span>
                </div>
            )}

            {/* Create and edit tutorial form */}
            <div className="admin-tutorial-editor">

                <div className="admin-tutorial-section-heading">
                    <div>
                        <span className="dashboard-eyebrow">
                            {editingId ? 'UPDATE CONTENT' : 'NEW CONTENT'}
                        </span>

                        <h3>
                            {editingId
                                ? 'Edit Tutorial'
                                : 'Create a Tutorial'}
                        </h3>
                    </div>

                    {editingId && (
                        <button
                            type="button"
                            className="admin-tutorial-cancel"
                            onClick={resetForm}
                        >
                            <X size={16} />
                            Cancel Editing
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="admin-tutorial-form-grid">

                        <div className="admin-tutorial-field">
                            <label htmlFor="tutorial-title">
                                Tutorial Title *
                            </label>

                            <input
                                id="tutorial-title"
                                name="title"
                                type="text"
                                maxLength={200}
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Deploying a React Application"
                                required
                            />

                            <span className="admin-tutorial-character-count">
                                {formData.title.length}/200 characters
                            </span>
                        </div>

                        <div className="admin-tutorial-field">
                            <label htmlFor="tutorial-technology">
                                Technology *
                            </label>

                            <input
                                id="tutorial-technology"
                                name="technology"
                                type="text"
                                maxLength={100}
                                value={formData.technology}
                                onChange={handleChange}
                                placeholder="e.g. React, Node.js, PostgreSQL"
                                required
                            />

                            <span className="admin-tutorial-character-count">
                                {formData.technology.length}/100 characters
                            </span>
                        </div>

                    </div>

                    <div className="admin-tutorial-field">
                        <label htmlFor="tutorial-description">
                            Short Description
                        </label>

                        <textarea
                            id="tutorial-description"
                            name="description"
                            rows="3"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Briefly explain what customers will learn..."
                        />
                    </div>

                    <div className="admin-tutorial-field">
                        <label htmlFor="tutorial-content">
                            Tutorial Content *
                        </label>

                        <textarea
                            id="tutorial-content"
                            name="content"
                            rows="12"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder={`Write your tutorial here.

Example:

Step 1: Prepare your application

Explain what the customer needs to do.

Step 2: Configure the application

Provide the necessary instructions.

Step 3: Deploy the application

Explain the deployment process.`}
                            required
                        />

                        <span className="admin-tutorial-content-hint">
                            <FileText size={15} />
                            The content will be displayed as plain text in the customer tutorial reader.
                        </span>
                    </div>

                    <div className="admin-tutorial-form-actions">
                        <button
                            type="submit"
                            className="admin-tutorial-save"
                            disabled={saving}
                        >
                            {saving ? (
                                <>
                                    <LoaderCircle
                                        size={17}
                                        className="spinning"
                                    />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={17} />
                                    {editingId
                                        ? 'Update Tutorial'
                                        : 'Create Draft'}
                                </>
                            )}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="admin-tutorial-secondary"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                </form>
            </div>

            {/* Existing tutorials */}
            <div className="admin-tutorial-list-section">

                <div className="admin-tutorial-section-heading">
                    <div>
                        <span className="dashboard-eyebrow">
                            CONTENT LIBRARY
                        </span>

                        <h3>Existing Tutorials</h3>
                    </div>

                    <span className="admin-tutorial-total">
                        {tutorials.length} {tutorials.length === 1
                            ? 'Tutorial'
                            : 'Tutorials'}
                    </span>
                </div>

                {loading ? (
                    <div className="admin-tutorial-loading">
                        <LoaderCircle
                            size={25}
                            className="spinning"
                        />
                        <p>Loading tutorials...</p>
                    </div>
                ) : tutorials.length === 0 ? (
                    <div className="admin-tutorial-empty">
                        <BookOpen size={40} />

                        <h3>No tutorials created yet</h3>

                        <p>
                            Create your first deployment tutorial using
                            the editor above.
                        </p>
                    </div>
                ) : (
                    <div className="admin-tutorial-list">

                        {tutorials.map((tutorial) => (
                            <article
                                className="admin-tutorial-card"
                                key={tutorial.tutorial_id}
                            >
                                <div className="admin-tutorial-card-main">

                                    <div className="admin-tutorial-card-icon">
                                        <Code2 size={22} />
                                    </div>

                                    <div className="admin-tutorial-card-info">

                                        <div className="admin-tutorial-card-meta">
                                            <span>
                                                {tutorial.technology}
                                            </span>

                                            <span
                                                className={`admin-tutorial-status ${
                                                    tutorial.is_published
                                                        ? 'published'
                                                        : 'draft'
                                                }`}
                                            >
                                                {tutorial.is_published
                                                    ? 'Published'
                                                    : 'Draft'}
                                            </span>
                                        </div>

                                        <h4>{tutorial.title}</h4>

                                        <p>
                                            {tutorial.description ||
                                                'No description provided.'}
                                        </p>

                                        <span className="admin-tutorial-card-date">
                                            Updated:{' '}
                                            {tutorial.updated_at
                                                ? new Date(
                                                    tutorial.updated_at
                                                ).toLocaleDateString()
                                                : 'Not available'}
                                        </span>

                                    </div>

                                </div>

                                <div className="admin-tutorial-card-actions">

                                    <button
                                        type="button"
                                        className="admin-tutorial-edit"
                                        onClick={() => handleEdit(tutorial)}
                                    >
                                        <Pencil size={16} />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className={`admin-tutorial-publish ${
                                            tutorial.is_published
                                                ? 'unpublish'
                                                : ''
                                        }`}
                                        onClick={() =>
                                            handlePublication(tutorial)
                                        }
                                        disabled={
                                            changingStatus === tutorial.tutorial_id
                                        }
                                    >
                                        {changingStatus === tutorial.tutorial_id ? (
                                            <LoaderCircle
                                                size={16}
                                                className="spinning"
                                            />
                                        ) : tutorial.is_published ? (
                                            <EyeOff size={16} />
                                        ) : (
                                            <Eye size={16} />
                                        )}

                                        {tutorial.is_published
                                            ? 'Unpublish'
                                            : 'Publish'}
                                    </button>

                                </div>
                            </article>
                        ))}

                    </div>
                )}

            </div>

        </section>
    );
};

export default AdminManageTutorials;
