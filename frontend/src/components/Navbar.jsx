import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useTheme } from '../context/useTheme.js';
import '../styles/Navbar.css';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="navbar">
            <div className="navbar-container">

                <a href="#home" className="navbar-brand" onClick={closeMenu}>
                    <img
                        src="/images/hero-1.png"
                        alt="DeployEasy Logo"
                        className="brand-logo"
                    />
                    <span className="brand-name">
                        Deploy<span>Easy</span>
                    </span>
                </a>

                <button
                    className="mobile-menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? '✕' : '☰'}
                </button>

                <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
                    <a href="#how-it-works" onClick={closeMenu}>
                        How It Works
                    </a>

                    <a href="#tutorials" onClick={closeMenu}>
                        Tutorials
                    </a>

                    <a href="#about" onClick={closeMenu}>
                        About
                    </a>

                    <div className="navbar-mobile-actions">
                        <button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? '☾' : '☀'}
                        </button>

                        <Link to="/login" className="nav-signin">
                            Sign In
                        </Link>

                        <Link to="/register" className="nav-get-started">
                            Get Started
                        </Link>
                    </div>
                </nav>

                <div className="navbar-actions">
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                        {theme === 'light' ? '☾' : '☀'}
                    </button>

                    <Link to="/login" className="nav-signin">
                        Sign In
                    </Link>

                    <Link to="/register" className="nav-get-started">
                        Get Started
                    </Link>
                </div>

            </div>
        </header>
    );
};

export default Navbar;
