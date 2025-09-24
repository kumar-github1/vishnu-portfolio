import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();



  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="page">
      <section className="section section-gray">
        <div className="container">
          <div style={{
            maxWidth: '800px',
            margin: '0 auto',
            padding: '2rem 0'
          }}>
            <div className="card">
              <div style={{ padding: '2rem' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '2rem'
                }}>
                  <h1 className="text-3xl font-bold text-dark">
                    Welcome, {user?.firstName}!
                  </h1>
                  <button
                    onClick={handleLogout}
                    className="btn-secondary"
                    style={{
                      padding: '0.5rem 1rem',
                      fontSize: '0.875rem'
                    }}
                  >
                    Logout
                  </button>
                </div>

                {/* User Profile Card */}
                <div className="card" style={{ marginBottom: '2rem' }}>
                  <div style={{ padding: '1.5rem' }}>
                    <h2 className="text-xl font-semibold mb-4 text-dark">Profile Information</h2>
                    <div className="grid grid-2" style={{ gap: '1rem' }}>
                      <div>
                        <p className="text-sm text-gray font-medium">Full Name</p>
                        <p className="text-dark">{user?.fullName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray font-medium">Username</p>
                        <p className="text-dark">@{user?.username}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray font-medium">Email</p>
                        <p className="text-dark">{user?.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray font-medium">Role</p>
                        <span style={{
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          backgroundColor: user?.role === 'admin' ? '#dcfce7' : '#dbeafe',
                          color: user?.role === 'admin' ? '#166534' : '#1e40af'
                        }}>
                          {user?.role === 'admin' ? '👑 Admin' : '👤 User'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Admin Section */}
                {isAdmin() && (
                  <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{
                      padding: '1.5rem',
                      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
                    }}>
                      <h2 className="text-xl font-semibold mb-4 text-dark">
                        🔧 Admin Tools
                      </h2>
                      <p className="text-gray mb-4">
                        As an admin, you have access to advanced portfolio management features.
                      </p>
                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link
                          to="/admin"
                          className="btn-primary"
                          style={{ textDecoration: 'none' }}
                        >
                          Manage Projects
                        </Link>
                        <Link
                          to="/admin/contacts"
                          className="btn-secondary"
                          style={{ textDecoration: 'none' }}
                        >
                          View Messages
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation */}
                <div className="card">
                  <div style={{ padding: '1.5rem' }}>
                    <h2 className="text-xl font-semibold mb-4 text-dark">Navigation</h2>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      <Link
                        to="/"
                        className="btn-secondary"
                        style={{ textDecoration: 'none' }}
                      >
                        📋 View Portfolio
                      </Link>
                      <Link
                        to="/projects"
                        className="btn-secondary"
                        style={{ textDecoration: 'none' }}
                      >
                        💼 Projects
                      </Link>
                      <Link
                        to="/contact"
                        className="btn-secondary"
                        style={{ textDecoration: 'none' }}
                      >
                        📧 Contact
                      </Link>
                    </div>
                  </div>
                </div>

                {/* User Role Info */}
                {!isAdmin() && (
                  <div style={{
                    marginTop: '2rem',
                    padding: '1rem',
                    backgroundColor: '#f8fafc',
                    borderRadius: '0.5rem',
                    border: '1px solid #e2e8f0'
                  }}>
                    <p className="text-sm text-gray">
                      <strong>Note:</strong> You have user-level access.
                      To manage projects, an admin needs to upgrade your role in the database.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;