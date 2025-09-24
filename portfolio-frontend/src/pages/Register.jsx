import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Link } from 'react-router-dom';

const Register = () => {
  const { register, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already logged in
  if (isAuthenticated()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    const { confirmPassword, ...registrationData } = formData;
    const result = await register(registrationData);

    if (result.success) {
      // Redirect will happen automatically due to auth state change
    } else {
      setError(result.error);
    }

    setLoading(false);
  };

  return (
    <div className="page">
      <section className="section section-gray">
        <div className="container">
          <div style={{
            maxWidth: '500px',
            margin: '0 auto',
            padding: '2rem 0'
          }}>
            <div className="card">
              <div style={{ padding: '2rem' }}>
                <h1 className="text-3xl font-bold text-center mb-8 text-dark">
                  Create Account
                </h1>

                {error && (
                  <div style={{
                    padding: '1rem',
                    marginBottom: '1.5rem',
                    backgroundColor: '#fef2f2',
                    color: '#dc2626',
                    borderRadius: '0.5rem',
                    border: '1px solid #fecaca'
                  }}>
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                    <div className="form-group">
                      <label htmlFor="firstName" className="form-label">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="Enter first name"
                        autoComplete="given-name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="lastName" className="form-label">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="form-input"
                        placeholder="Enter last name"
                        autoComplete="family-name"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="username" className="form-label">
                      Username
                    </label>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Choose a username"
                      autoComplete="username"
                      minLength="3"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Enter your email"
                      autoComplete="email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="password" className="form-label">
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Create a password"
                      autoComplete="new-password"
                      minLength="6"
                    />
                    <p className="text-sm text-gray" style={{ marginTop: '0.5rem' }}>
                      Password must be at least 6 characters long
                    </p>
                  </div>

                  <div className="form-group">
                    <label htmlFor="confirmPassword" className="form-label">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      minLength="6"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      marginBottom: '1.5rem',
                      opacity: loading ? 0.7 : 1,
                      cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>

                  <div className="text-center">
                    <p className="text-gray">
                      Already have an account?{' '}
                      <Link
                        to="/login"
                        style={{
                          color: '#3b82f6',
                          textDecoration: 'none',
                          fontWeight: '500'
                        }}
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>

                  <div className="text-center" style={{ marginTop: '1rem' }}>
                    <p className="text-sm text-gray">
                      <Link
                        to="/"
                        style={{
                          color: '#6b7280',
                          textDecoration: 'none'
                        }}
                      >
                        ← Back to Portfolio
                      </Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>

            {/* Info about user role */}
            <div className="card" style={{ marginTop: '1.5rem' }}>
              <div style={{ padding: '1.5rem', backgroundColor: '#f0f9ff' }}>
                <h3 className="text-lg font-semibold mb-2 text-dark">Account Information</h3>
                <div className="text-sm text-gray">
                  <p>• New accounts are created with <strong>user</strong> role by default</p>
                  <p>• Users can view portfolio content</p>
                  <p>• Admin access requires manual role update in database</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register;