import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import '../styles/Login.css';
import '../styles/Register.css';

const Register = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setMessage('');
    };

const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    if (formData.password !== formData.confirmPassword) {
        setMessage('Passwords do not match.');
        return;
    }

    if (formData.password.length < 8) {
        setMessage('Password must contain at least 8 characters.');
        return;
    }

    try {
        setLoading(true);

        const response = await fetch(
            `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/register`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    full_name: formData.fullName,
                    email: formData.email,
                    password: formData.password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed.');
        }

        navigate('/login', {
            state: {
                message: 'Account created successfully. You can now sign in.'
            }
        });

    } catch (error) {
        setMessage(error.message || 'Unable to connect to the server.');
    } finally {
        setLoading(false);
    }
};

    return (
        <main className="auth-page register-page">

            {/* BRANDING PANEL */}
            <section className="auth-brand-panel">
                <Link to="/" className="auth-brand">
                    <img src="/images/hero-1.png" alt="DeployEasy logo" />
                    <span>
                        Deploy<span>Easy</span>
                    </span>
                </Link>

                <div className="auth-brand-content">
                    <span className="auth-eyebrow">
                        GET STARTED TODAY
                    </span>

                    <h1>
                        Turn your ideas
                        <span> into something</span>
                        live.
                    </h1>

                    <p>
                        Create your DeployEasy account and take the next
                        step towards learning deployment, managing your
                        projects, and getting your applications online.
                    </p>

                    <div className="auth-brand-bottom">
                        <span className="auth-status-dot"></span>
                        Learn independently. Get assistance when needed.
                    </div>
                </div>

                <span className="auth-panel-decoration decoration-one"></span>
                <span className="auth-panel-decoration decoration-two"></span>
            </section>

            {/* REGISTRATION FORM */}
            <section className="auth-form-panel register-form-panel">
                <div className="auth-form-container">

                    <Link to="/" className="auth-mobile-brand">
                        <img src="/images/hero-1.png" alt="" />
                        DeployEasy
                    </Link>

                    <div className="auth-form-heading">
                        <span className="auth-eyebrow">
                            CREATE YOUR ACCOUNT
                        </span>

                        <h2>Join DeployEasy</h2>

                        <p>
                            Enter your details below to create your account.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">

                        <div className="auth-field">
                            <label htmlFor="fullName">Full name</label>

                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="registerEmail">
                                Email address
                            </label>

                            <input
                                id="registerEmail"
                                name="email"
                                type="email"
                                placeholder="Enter your email address"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="auth-field">
                            <label htmlFor="registerPassword">
                                Password
                            </label>

                            <div className="auth-password-wrapper">
                                <input
                                    id="registerPassword"
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    minLength={8}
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

                            <span className="register-field-hint">
                                Use at least 8 characters.
                            </span>
                        </div>

                        <div className="auth-field">
                            <label htmlFor="confirmPassword">
                                Confirm password
                            </label>

                            <div className="auth-password-wrapper">
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Re-enter your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />

                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                >
                                    {showConfirmPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="auth-submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                            
                        </button>

                        {message && (
                            <p className="auth-message" role="status">
                                {message}
                            </p>
                        )}
                    </form>

                    <p className="auth-switch">
                        Already have an account?
                        <Link to="/login"> Sign in</Link>
                    </p>

                    <Link to="/" className="auth-back-link">
                        ← Back to homepage
                    </Link>

                </div>
            </section>
        </main>
    );
};

export default Register;
