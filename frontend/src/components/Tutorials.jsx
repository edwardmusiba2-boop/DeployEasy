
import { useEffect, useState } from 'react';
import '../styles/Tutorials.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Tutorials = () => {
    const [tutorials, setTutorials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const controller = new AbortController();

        const fetchTutorials = async () => {
            try {
                const response = await fetch(
                    `${API_URL}/api/tutorials`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve tutorials.');
                }

                const data = await response.json();

                setTutorials(data.tutorials || []);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError('Tutorials are currently unavailable.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchTutorials();

        return () => controller.abort();
    }, []);

    return (
        <section className="tutorials-section" id="tutorials">
            <div className="tutorials-container">

                <div className="tutorials-heading">
                    <div>
                        <span className="section-label">
                            LEARN AND GROW
                        </span>

                        <h2>
                            Learn to deploy.
                            <span> Build with confidence.</span>
                        </h2>

                        <p>
                            Explore practical tutorials designed to help
                            you understand the process of hosting your
                            applications online.
                        </p>
                    </div>

                    <div className="tutorials-heading-note">
                        <span>LEARNING RESOURCES</span>
                        <strong>Start with the basics.</strong>
                    </div>
                </div>

                {loading ? (
                    <div className="tutorials-message">
                        Loading tutorials...
                    </div>
                ) : error ? (
                    <div className="tutorials-message">
                        {error}
                    </div>
                ) : tutorials.length === 0 ? (
                    <div className="tutorials-message">
                        No published tutorials are available yet.
                    </div>
                ) : (
                    <div className="tutorials-grid">
                        {tutorials.slice(0, 3).map((tutorial) => (
                            <article
                                className="tutorial-card"
                                key={tutorial.tutorial_id}
                            >
                                <div className="tutorial-card-top">
                                    <span className="tutorial-category">
                                        {tutorial.technology}
                                    </span>

                                    <span className="tutorial-arrow">
                                        ↗
                                    </span>
                                </div>

                                <h3>{tutorial.title}</h3>

                                <p>
                                    {tutorial.description ||
                                        'Explore this tutorial to learn more about application deployment.'}
                                </p>
                                <div className="card-accent-line"></div>
                            </article>
                        ))}
                    </div>
                )}

                <div className="tutorials-bottom">
                    <p>
                        New to deployment? Start learning one step at a time.
                    </p>

                    <a href="#get-started">
                        Explore DeployEasy <span>→</span>
                    </a>
                </div>

            </div>
        </section>
    );
};

export default Tutorials;
