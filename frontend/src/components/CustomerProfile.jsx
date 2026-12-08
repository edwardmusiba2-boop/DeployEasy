
import '../styles/CustomerProfile.css';

const CustomerProfile = () => {
    const storedUser = sessionStorage.getItem('user');
    const user = storedUser ? JSON.parse(storedUser) : {};

    const fullName = user.full_name || 'Not available';
    const email = user.email || 'Not available';
    const accountStatus = user.status || 'Active';
    const accountType = 'Customer Account';

    const initials = fullName === 'Not available'
        ? 'U'
        : fullName
            .split(' ')
            .filter(Boolean)
            .map((part) => part[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();

    return (
        <div className="customer-profile">
            <div className="profile-heading">
                <h2>My Profile</h2>
                <p>View your personal and account information.</p>
            </div>

            <div className="profile-overview-card">
                <div className="profile-avatar">
                    {initials}
                </div>

                <div className="profile-overview-details">
                    <h3>{fullName}</h3>
                    <p>{email}</p>
                    <span className="profile-account-label">
                        Customer Account
                    </span>
                </div>
            </div>

            <div className="profile-section">
                <div className="profile-section-heading">
                    <div className="profile-section-icon">
                        <i className="fas fa-user"></i>
                    </div>

                    <div>
                        <h3>Personal Information</h3>
                        <p>Your basic personal details.</p>
                    </div>
                </div>

                <div className="profile-details-grid">
                    <div className="profile-detail-item">
                        <span>Full Name</span>
                        <strong>{fullName}</strong>
                    </div>

                    <div className="profile-detail-item">
                        <span>Email Address</span>
                        <strong>{email}</strong>
                    </div>
                </div>
            </div>

            <div className="profile-section">
                <div className="profile-section-heading">
                    <div className="profile-section-icon">
                        <i className="fas fa-id-card"></i>
                    </div>

                    <div>
                        <h3>Account Information</h3>
                        <p>General information about your account.</p>
                    </div>
                </div>

                <div className="profile-details-grid">
                    <div className="profile-detail-item">
                        <span>Account Status</span>
                        <strong className="profile-status">
                            <span className="profile-status-dot"></span>
                            {accountStatus}
                        </strong>
                    </div>

                    <div className="profile-detail-item">
                        <span>Account Type</span>
                        <strong>{accountType}</strong>
                    </div>
                </div>
            </div>

            <div className="profile-section">
                <div className="profile-section-heading">
                    <div className="profile-section-icon">
                        <i className="fas fa-shield-alt"></i>
                    </div>

                    <div>
                        <h3>Security</h3>
                        <p>Information about keeping your account secure.</p>
                    </div>
                </div>

                <div className="profile-security-item">
                    <div className="security-item-icon">
                        <i className="fas fa-lock"></i>
                    </div>

                    <div className="security-item-details">
                        <strong>Password Management</strong>
                        <p>
                            Password changes and password recovery
                            options will be available here in a future update.
                        </p>
                    </div>

                    <span className="security-coming-soon">
                        Coming Soon
                    </span>
                </div>

                <div className="profile-security-item">
                    <div className="security-item-icon">
                        <i className="fas fa-user-shield"></i>
                    </div>

                    <div className="security-item-details">
                        <strong>Account Security</strong>
                        <p>
                            Keep your login credentials private and
                            always sign out when using a shared device.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerProfile;
