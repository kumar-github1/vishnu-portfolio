import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Link } from 'react-router-dom';

const Login = () => {
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

    const result = await login(formData);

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
            maxWidth: '400px',
            margin: '0 auto',
            padding: '2rem 0'
          }}>
            <div className="card">
              <div style={{ padding: '2rem' }}>
                <h1 className="text-3xl font-bold text-center mb-8 text-dark">
                  Login to Portfolio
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
                      placeholder="Enter your password"
                      autoComplete="current-password"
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
                    {loading ? 'Signing In...' : 'Sign In'}
                  </button>

                  <div className="text-center">
                    <p className="text-gray">
                      Don't have an account?{' '}
                      <Link
                        to="/register"
                        style={{
                          color: '#3b82f6',
                          textDecoration: 'none',
                          fontWeight: '500'
                        }}
                      >
                        Sign up here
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

            {/* Demo credentials info */}
            <div className="card" style={{ marginTop: '1.5rem' }}>
              <div style={{ padding: '1.5rem', backgroundColor: '#f8fafc' }}>
                <h3 className="text-lg font-semibold mb-2 text-dark">Demo Credentials</h3>
                <div className="text-sm text-gray">
                  <p><strong>Admin:</strong> admin@portfolio.com / admin123456</p>
                  <p><strong>Note:</strong> Admin can manage projects</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;