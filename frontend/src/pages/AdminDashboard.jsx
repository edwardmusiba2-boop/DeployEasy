
import { useTheme } from '../context/useTheme.js';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import {
    LayoutDashboard,
    FolderOpen,
    BookOpen,
    Users,
    UserRound,
    LogOut,
    Menu,
    Moon,
    Sun,
    Clock3,
    GraduationCap,
    X,
} from 'lucide-react';

import '../styles/CustomerDashboard.css';
import AdminSubmittedProjects from '../components/AdminSubmittedProjects.jsx';
import AdminManageTutorials from '../components/AdminManageTutorials.jsx';

const AdminDashboard = () => {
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
        { name: 'Overview', icon: LayoutDashboard },
        { name: 'Submitted Projects', icon: FolderOpen },
        { name: 'Manage Tutorials', icon: BookOpen },
        { name: 'Manage Customers', icon: Users },
        { name: 'Profile', icon: UserRound },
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
                                    ADMINISTRATOR WORKSPACE
                                </span>

                                <h1>
                                    Welcome back, {user.full_name || 'Administrator'}.
                                </h1>

                                <p>
                                    Manage customer submissions, oversee
                                    deployment assistance, and maintain
                                    learning resources.
                                </p>
                            </div>
                        </div>

                        <div className="dashboard-summary-grid">
                            <div className="dashboard-summary-card">
                                <span className="summary-icon">
                                    <FolderOpen size={23} />
                                </span>

                                <div>
                                    <h3>Submitted Projects</h3>
                                    <p>
                                        Review and manage customer
                                        project submissions.
                                    </p>
                                </div>
                            </div>

                            <div className="dashboard-summary-card">
                                <span className="summary-icon">
                                    <Clock3 size={23} />
                                </span>

                                <div>
                                    <h3>Deployment Assistance</h3>
                                    <p>
                                        Track projects requiring
                                        deployment assistance.
                                    </p>
                                </div>
                            </div>

                            <div className="dashboard-summary-card">
                                <span className="summary-icon">
                                    <GraduationCap size={23} />
                                </span>

                                <div>
                                    <h3>Tutorial Management</h3>
                                    <p>
                                        Create and maintain deployment
                                        tutorials for customers.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="dashboard-lower-section">
                            <div className="dashboard-section-heading">
                                <div>
                                    <span className="dashboard-eyebrow">
                                        ADMINISTRATION
                                    </span>

                                    <h2>Platform management</h2>
                                </div>
                            </div>

                            <div className="journey-steps">
                                <div className="journey-step">
                                    <span>01</span>
                                    <div>
                                        <h3>Review submissions</h3>
                                        <p>
                                            Examine customer source code
                                            and project requirements.
                                        </p>
                                    </div>
                                </div>

                                <div className="journey-step">
                                    <span>02</span>
                                    <div>
                                        <h3>Assist with deployment</h3>
                                        <p>
                                            Help customers get their
                                            applications hosted online.
                                        </p>
                                    </div>
                                </div>

                                <div className="journey-step">
                                    <span>03</span>
                                    <div>
                                        <h3>Manage learning resources</h3>
                                        <p>
                                            Keep tutorials updated and
                                            available to customers.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'Submitted Projects':
                return <AdminSubmittedProjects />;

            case 'Manage Tutorials':
                return <AdminManageTutorials />;

            case 'Manage Customers':
                return (
                    <div className="dashboard-placeholder">
                        <span className="dashboard-eyebrow">
                            CUSTOMER MANAGEMENT
                        </span>

                        <h2>Manage Customers</h2>

                        <p>
                            View and manage registered customer accounts.
                            This section will be implemented after the assessment.
                        </p>
                    </div>
                );

            case 'Profile':
                return (
                    <div className="dashboard-placeholder">
                        <span className="dashboard-eyebrow">
                            ADMINISTRATOR ACCOUNT
                        </span>

                        <h2>Admin Profile</h2>

                        <p>
                            Administrator account information will
                            be displayed here.
                        </p>
                    </div>
                );

            default:
                return null;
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
                        {(user.full_name || 'A').charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>{user.full_name || 'Administrator'}</strong>
                        <span>Administrator Account</span>
                    </div>
                </div>

                <span className="sidebar-label">ADMINISTRATION</span>

                <nav className="dashboard-navigation">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.name}
                                className={`dashboard-nav-item ${
                                    activeSection === item.name ? 'active' : ''
                                }`}
                                onClick={() => handleNavigation(item.name)}
                            >
                                <span className="nav-icon">
                                    <Icon size={19} />
                                </span>

                                {item.name}
                            </button>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <button
                        className="dashboard-logout"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>

                    <span className="sidebar-version">
                        DeployEasy Admin Workspace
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
                        {menuOpen ? (
                            <X size={22} />
                        ) : (
                            <Menu size={22} />
                        )}
                    </button>

                    <div className="topbar-breadcrumb">
                        Administration <span>/</span> {activeSection}
                    </div>

                    <div className="topbar-actions">
                        <button
                            className="theme-toggle"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? (
                                <Moon size={19} />
                            ) : (
                                <Sun size={19} />
                            )}
                        </button>

                        <div className="topbar-user">
                            <span>{user.full_name || 'Administrator'}</span>

                            <div className="account-avatar small-avatar">
                                {(user.full_name || 'A').charAt(0).toUpperCase()}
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

export default AdminDashboard;
