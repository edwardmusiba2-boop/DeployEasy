
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [message, setMessage] = useState(
        location.state?.message || ''
    );

    const [loading, setLoading] = useState(false);



const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
        setLoading(true);

        const response = await fetch(
            `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/login`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed.');
        }

        if (!data.token || !data.user) {
            throw new Error('Invalid response received from the server.');
        }

        sessionStorage.setItem('token', data.token);
        sessionStorage.setItem('user', JSON.stringify(data.user));

        if (data.user.role === 'admin') {
            navigate('/admin/dashboard');
        } else {
            navigate('/customer/dashboard');
        }

    } catch (error) {
        setMessage(error.message || 'Unable to connect to the server.');
    } finally {
        setLoading(false);
    }
};


    return (
        <main className="auth-page">
            <section className="auth-brand-panel">
                <Link to="/" className="auth-brand">
                    <img src="/images/hero-1.png" alt="DeployEasy logo" />
                    <span>Deploy<span>Easy</span></span>
                </Link>

                <div className="auth-brand-content">
                    <span className="auth-eyebrow">WELCOME BACK</span>

                    <h1>
                        Your next
                        <span> deployment</span>
                        starts here.
                    </h1>

                    <p>
                        Sign in to continue learning, manage your projects,
                        and get the deployment assistance you need.
                    </p>

                    <div className="auth-brand-bottom">
                        <span className="auth-status-dot"></span>
                        Your journey to getting online continues here.
                    </div>
                </div>

                <span className="auth-panel-decoration decoration-one"></span>
                <span className="auth-panel-decoration decoration-two"></span>
            </section>

            <section className="auth-form-panel">
                <div className="auth-form-container">
                    <Link to="/" className="auth-mobile-brand">
                        <img src="/images/hero-1.png" alt="" />
                        DeployEasy
                    </Link>

                    <div className="auth-form-heading">
                        <span className="auth-eyebrow">YOUR ACCOUNT</span>
                        <h2>Sign in to DeployEasy</h2>
                        <p>Enter your account details to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="auth-field">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email address"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <div className="auth-label-row">
                                <label htmlFor="password">Password</label>
                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="auth-password-wrapper">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Signing In...' : 'Login In'}
                    
                        </button>

                        {message && (
                            <p className="auth-message" role="status">
                                {message}
                            </p>
                        )}
                    </form>

                    <p className="auth-switch">
                        Don't have an account?
                        <Link to="/register"> Create an account</Link>
                    </p>

                    <Link to="/" className="auth-back-link">
                        ← Back to homepage
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default Login;
