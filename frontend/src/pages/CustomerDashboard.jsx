import { useTheme } from '../context/useTheme.js';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/CustomerDashboard.css';

import CustomerTutorials from '../components/CustomerTutorials.jsx';
import CustomerSubmitProject from '../components/CustomerSubmitProject.jsx';
import CustomerMyProjects from '../components/CustomerMyProjects.jsx';
import CustomerProfile from '../components/CustomerProfile.jsx';

const CustomerDashboard = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    const [activeSection, setActiveSection] = useState('Overview');
    const [menuOpen, setMenuOpen] = useState(false);

    let user = {};

    try {
        user = JSON.parse(sessionStorage.getItem('user') || '{}');
    } catch {
        user = {};
    }

    const navigation = [
        { name: 'Overview', icon: '⌂' },
        { name: 'Tutorials', icon: '▤' },
        { name: 'Submit a Project', icon: '＋' },
        { name: 'My Projects', icon: '▣' },
        { name: 'Profile', icon: '◉' }
    ];

    const handleLogout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        navigate('/login');
    };

    const handleNavigation = (section) => {
        setActiveSection(section);
        setMenuOpen(false);
    };

const renderContent = () => {
    switch (activeSection) {
             case 'Overview':
                return (
                    <div className="dashboard-overview">
                        <div className="dashboard-welcome">
                            <div>
                                <span className="dashboard-eyebrow">
                                    CUSTOMER WORKSPACE
                                </span>
                                <h1>
                                    Welcome back, {user.full_name || 'Customer'}.
                                </h1>
                                <p>
                                    Learn, manage your projects, and get
                                    assistance with deployment.
                                </p>
                            </div>

                            <button
                                className="dashboard-primary-btn"
                                onClick={() => handleNavigation('Submit a Project')}
                            >
                                Submit a Project
                            </button>
                        </div>

                        <div className="dashboard-summary-grid">
                            <div className="dashboard-summary-card">
                                <span className="summary-icon">▤</span>
                                <div>
                                    <h3>Learn</h3>
                                    <p>Explore deployment tutorials and guides.</p>
                                </div>
                            </div>

                            <div className="dashboard-summary-card">
                                <span className="summary-icon">＋</span>
                                <div>
                                    <h3>Get Assistance</h3>
                                    <p>Submit your application for deployment help.</p>
                                </div>
                            </div>

                            <div className="dashboard-summary-card">
                                <span className="summary-icon">▣</span>
                                <div>
                                    <h3>Track Projects</h3>
                                    <p>Keep track of your submitted projects.</p>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-lower-section">
                            <div className="dashboard-section-heading">
                                <div>
                                    <span className="dashboard-eyebrow">
                                        GET STARTED
                                    </span>
                                    <h2>Your deployment journey</h2>
                                </div>
                            </div>

                            <div className="journey-steps">
                                <div className="journey-step">
                                    <span>01</span>
                                    <div>
                                        <h3>Learn the process</h3>
                                        <p>Understand how applications are hosted.</p>
                                    </div>
                                </div>

                                <div className="journey-step">
                                    <span>02</span>
                                    <div>
                                        <h3>Prepare your project</h3>
                                        <p>Get your source code ready for deployment.</p>
                                    </div>
                                </div>

                                <div className="journey-step">
                                    <span>03</span>
                                    <div>
                                        <h3>Get online</h3>
                                        <p>Deploy independently or request assistance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

         case 'Tutorials':
            return <CustomerTutorials />;

        case 'Submit a Project':
            return <CustomerSubmitProject />;

        case 'My Projects':
            return <CustomerMyProjects />;
        case 'Profile':
            return <CustomerProfile />;

            default:
                return (
                    <div className="dashboard-placeholder">
                        <span className="dashboard-eyebrow">
                            CUSTOMER WORKSPACE
                        </span>
                        <h2>{activeSection}</h2>
                        <p>
                            This section will be implemented in the next stage.
                        </p>
                    </div>
                );
        }
    };

    return (
        <div className="customer-dashboard">

            {menuOpen && (
                <button
                    className="dashboard-overlay"
                    aria-label="Close navigation"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            <aside className={`dashboard-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
                <Link to="/" className="dashboard-brand">
                    <img src="/images/hero-1.png" alt="DeployEasy logo" />
                    <span>Deploy<span>Easy</span></span>
                </Link>

                <div className="sidebar-account">
                    <div className="account-avatar">
                        {(user.full_name || 'C').charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <strong>{user.full_name || 'Customer'}</strong>
                        <span>Customer Account</span>
                    </div>
                </div>

                <span className="sidebar-label">WORKSPACE</span>

                <nav className="dashboard-navigation">
                    {navigation.map((item) => (
                        <button
                            key={item.name}
                            className={`dashboard-nav-item ${
                                activeSection === item.name ? 'active' : ''
                            }`}
                            onClick={() => handleNavigation(item.name)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.name}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        <span>↪</span>
                        Sign Out
                    </button>

                    <span className="sidebar-version">
                        DeployEasy Customer Workspace
                    </span>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-topbar">
                    <button
                        className="dashboard-menu-toggle"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                    >
                        ☰
                    </button>

                    <div className="topbar-breadcrumb">
                        Workspace <span>/</span> {activeSection}
                    </div>

                    <div className="topbar-actions">
                        <button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? '☾' : '☀'}
                        </button>

                        <div className="topbar-user">
                            <span>{user.full_name || 'Customer'}</span>
                            <div className="account-avatar small-avatar">
                                {(user.full_name || 'C').charAt(0).toUpperCase()}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="dashboard-content">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default CustomerDashboard;
