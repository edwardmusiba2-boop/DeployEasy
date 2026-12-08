
import '../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-main">

                    {/* BRAND */}
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <img
                                src="/images/hero-1.png"
                                alt="DeployEasy Logo"
                            />

                            <span>
                                Deploy<span>Easy</span>
                            </span>
                        </a>

                        <p>
                            Making application deployment simpler
                            through practical learning resources
                            and reliable deployment assistance.
                        </p>
                    </div>

                    {/* EXPLORE */}
                    <div className="footer-column">
                        <h3>Explore</h3>

                        <a href="#home">Home</a>
                        <a href="#how-it-works">How It Works</a>
                        <a href="#features">Features</a>
                        <a href="#tutorials">Tutorials</a>
                        <a href="#about">About Us</a>
                    </div>

                    {/* ACCOUNT */}
                    <div className="footer-column">
                        <h3>Account</h3>

                        <a href="#signin">Sign In</a>
                        <a href="#get-started">Create Account</a>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>
                        © {new Date().getFullYear()} DeployEasy.
                        All rights reserved.
                    </p>

                    <span>
                        Built to make deployment easier.
                    </span>
                </div>

            </div>

        </footer>
    );
};

export default Footer;
