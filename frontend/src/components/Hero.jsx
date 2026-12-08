import { Link } from 'react-router-dom';
import '../styles/Hero.css';

const Hero = () => {
    return (
        <section className="hero-section" id="home">
            <div className="hero-container">

                <div className="hero-content">
                    <span className="hero-label">
                        DEPLOYMENT MADE SIMPLER
                    </span>

                    <h1>
                        Your code deserves
                        <span> to be online.</span>
                    </h1>

                    <p>
                        Whether you're learning deployment or need a
                        helping hand, DeployEasy makes getting your
                        application online simpler.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="nav-get-started">
                            Get Started
                        </Link>

                        <a href="#tutorials" className="hero-secondary-btn">
                            Explore Tutorials
                        </a>
                    </div>

                    <div className="hero-note">
                        Learn at your own pace. Get assistance when you need it.
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="visual-heading">
                        <span className="visual-dot"></span>
                        Your deployment journey
                    </div>

                    <div className="workflow">

                        <div className="workflow-card">
                            <div className="workflow-icon">&lt;/&gt;</div>
                            <div>
                                <h3>Your source code</h3>
                                <p>React, Node.js, PHP and more</p>
                            </div>
                        </div>

                        <div className="workflow-connector"></div>

                        <div className="workflow-card">
                            <div className="workflow-icon">&lt;/&gt;</div>
                            <div>
                                <h3>Build & configure</h3>
                                <p>Prepare your application</p>
                            </div>
                        </div>

                        <div className="workflow-connector"></div>

                        <div className="workflow-card">
                            <div className="workflow-icon cloud-icon">☁</div>
                            <div>
                                <h3>Deployment assistance</h3>
                                <p>Get help hosting your project</p>
                            </div>
                        </div>

                        <div className="workflow-connector"></div>

                        <div className="workflow-success">
                            <span className="success-check">✓</span>
                            <div>
                                <h3>Your website is live</h3>
                                <p>Ready to share with the world</p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
