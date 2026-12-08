
import { useEffect, useState } from 'react';
import '../styles/CustomerTutorials.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const CustomerTutorials = () => {
    const [tutorials, setTutorials] = useState([]);
    const [selectedTutorial, setSelectedTutorial] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchTutorials = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await fetch(`${API_URL}/api/tutorials`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Unable to retrieve tutorials.'
                    );
                }

                if (!data.success || !Array.isArray(data.tutorials)) {
                    throw new Error('The server returned an invalid tutorial response.');
                }

                setTutorials(data.tutorials);
            } catch (err) {
                setError(err.message || 'Unable to connect to the server.');
            } finally {
                setLoading(false);
            }
        };

        fetchTutorials();
    }, []);

    if (selectedTutorial) {
        return (
            <section className="customer-tutorials">
                <button
                    className="tutorial-back-btn"
                    onClick={() => setSelectedTutorial(null)}
                >
                    ← Back to tutorials
                </button>

                <article className="tutorial-reading">
                    <span className="tutorial-technology">
                        {selectedTutorial.technology}
                    </span>

                    <h1>{selectedTutorial.title}</h1>

                    <p className="tutorial-reading-description">
                        {selectedTutorial.description}
                    </p>

                    <div className="tutorial-reading-divider" />

                    <div className="tutorial-content">
                        {selectedTutorial.content}
                    </div>
                </article>
            </section>
        );
    }

    return (
        <section className="customer-tutorials">
            <div className="tutorials-heading">
                <div>
                    <span className="dashboard-eyebrow">
                        LEARNING RESOURCES
                    </span>
                    <h1>Deployment Tutorials</h1>
                    <p>
                        Learn how to prepare, configure, and deploy your
                        applications online.
                    </p>
                </div>

                {!loading && !error && (
                    <span className="tutorial-count">
                        {tutorials.length} {tutorials.length === 1 ? 'Tutorial' : 'Tutorials'}
                    </span>
                )}
            </div>

            {loading && (
                <div className="tutorials-message">
                    Loading tutorials...
                </div>
            )}

            {!loading && error && (
                <div className="tutorials-message tutorial-error">
                    <p>{error}</p>
                    <button onClick={() => window.location.reload()}>
                        Reload page
                    </button>
                </div>
            )}

            {!loading && !error && tutorials.length === 0 && (
                <div className="tutorials-message">
                    <h2>No tutorials available yet</h2>
                    <p>
                        Published deployment tutorials will appear here.
                    </p>
                </div>
            )}

            {!loading && !error && tutorials.length > 0 && (
                <div className="customer-tutorial-grid">
                    {tutorials.map((tutorial, index) => (
                        <article
                            className="customer-tutorial-card"
                            key={tutorial.tutorial_id}
                        >
                            <div className="tutorial-card-top">
                                <span className="tutorial-card-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>

                                <span className="tutorial-technology">
                                    {tutorial.technology}
                                </span>
                            </div>

                            <h2>{tutorial.title}</h2>

                            <p>{tutorial.description}</p>

                            <button
                                className="tutorial-read-btn"
                                onClick={() => setSelectedTutorial(tutorial)}
                            >
                                Read tutorial <span>→</span>
                            </button>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
};

export default CustomerTutorials;
