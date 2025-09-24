import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { projectsApi } from '../services/api';
import { Link } from 'react-router-dom';
import ProjectForm from '../components/ProjectForm';

const AdminPanel = () => {
  const { user, token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProject, setEditingProject] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await projectsApi.getAll();
      setProjects(data);
    } catch (err) {
      setError('Failed to load projects');
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId) => {
    if (!confirm('Are you sure you want to delete this project?')) {
      return;
    }

    try {
      await projectsApi.delete(projectId, token);
      
      // Refresh projects list
      fetchProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Failed to delete project');
    }
  };

  if (loading) {
    return (
      <div className="page">
        <section className="section section-gray">
          <div className="container">
            <div className="text-center">
              <h1 className="section-title">Loading Admin Panel...</h1>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <section className="section section-gray">
          <div className="container">
            <div className="text-center">
              <h1 className="section-title">Error Loading Admin Panel</h1>
              <p className="text-gray mb-8">{error}</p>
              <button
                className="btn-primary"
                onClick={fetchProjects}
              >
                Retry
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section section-gray">
        <div className="container">
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h1 className="section-title">Admin Panel - Projects Management</h1>
              <Link
                to="/dashboard"
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                ← Back to Dashboard
              </Link>
            </div>

            {/* Welcome Card */}
            <div className="card" style={{ marginBottom: '2rem' }}>
              <div style={{
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #e0f2fe 0%, #b3e5fc 100%)'
              }}>
                <h2 className="text-xl font-semibold mb-2 text-dark">
                  👋 Welcome, Admin {user?.firstName}!
                </h2>
                <p className="text-gray">
                  Manage your portfolio projects and contact messages from this admin panel.
                </p>
              </div>
            </div>

            {/* Management Menu */}
            <div className="card" style={{ marginBottom: '2rem' }}>
              <div style={{ padding: '1.5rem' }}>
                <h2 className="text-xl font-semibold mb-4 text-dark">
                  🛠️ Management Tools
                </h2>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem'
                }}>
                  <div className="card" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)'
                  }}>
                    <h3 className="text-lg font-semibold mb-2 text-dark">
                      📁 Projects
                    </h3>
                    <p className="text-gray mb-3">
                      Manage your portfolio projects
                    </p>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="btn-primary"
                      style={{ width: '100%' }}
                    >
                      Add New Project
                    </button>
                  </div>

                  <div className="card" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)'
                  }}>
                    <h3 className="text-lg font-semibold mb-2 text-dark">
                      📧 Contact Messages
                    </h3>
                    <p className="text-gray mb-3">
                      View and manage contact form submissions
                    </p>
                    <Link
                      to="/admin/contacts"
                      className="btn-primary"
                      style={{ 
                        textDecoration: 'none',
                        display: 'inline-block',
                        width: '100%',
                        textAlign: 'center'
                      }}
                    >
                      Manage Contacts
                    </Link>
                  </div>
                </div>
              </div>
            </div>



            {/* Projects List */}
            <div className="card">
              <div style={{ padding: '1.5rem' }}>
                <h2 className="text-xl font-semibold mb-4 text-dark">
                  Current Projects ({projects.length})
                </h2>

                {projects.length === 0 ? (
                  <div className="text-center" style={{ padding: '3rem' }}>
                    <p className="text-gray">No projects found.</p>
                    <button
                      onClick={() => setShowAddForm(true)}
                      className="btn-primary"
                      style={{ marginTop: '1rem' }}
                    >
                      Add Your First Project
                    </button>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {projects.map((project) => (
                      <div key={project._id} className="card">
                        <div style={{ padding: '1.5rem' }}>
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            marginBottom: '1rem'
                          }}>
                            <div>
                              <h3 className="text-lg font-semibold text-dark mb-2">
                                {project.title}
                              </h3>
                              <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                                <span className="tag tag-primary">
                                  {project.category}
                                </span>
                                <span className="text-sm text-gray">
                                  {project.period}
                                </span>
                              </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <button
                                onClick={() => setEditingProject(project)}
                                className="btn-secondary"
                                style={{
                                  padding: '0.5rem 1rem',
                                  fontSize: '0.75rem'
                                }}
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(project.id)}
                                style={{
                                  padding: '0.5rem 1rem',
                                  fontSize: '0.75rem',
                                  backgroundColor: '#dc2626',
                                  color: 'white',
                                  border: 'none',
                                  borderRadius: '0.375rem',
                                  cursor: 'pointer'
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </div>

                          <p className="text-gray mb-3" style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            {project.description}
                          </p>

                          <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.5rem',
                            marginBottom: '1rem'
                          }}>
                            {(project.technologies || []).slice(0, 5).map((tech, index) => (
                              <span key={index} className="tag">
                                {tech}
                              </span>
                            ))}
                            {(project.technologies || []).length > 5 && (
                              <span className="tag">
                                +{(project.technologies || []).length - 5} more
                              </span>
                            )}
                          </div>

                          <div style={{ display: 'flex', gap: '1rem' }}>
                            <a
                              href={project.githubLink || project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                textDecoration: 'none',
                                fontSize: '0.875rem'
                              }}
                            >
                              <svg style={{
                                width: '1rem',
                                height: '1rem',
                                marginRight: '0.5rem'
                              }} fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                              </svg>
                              GitHub
                            </a>
                            {((project.liveLink && project.liveLink !== '#') ||
                              (project.demo && project.demo !== '#')) && (
                              <a
                                href={project.liveLink || project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray"
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  textDecoration: 'none',
                                  fontSize: '0.875rem'
                                }}
                              >
                                <svg style={{
                                  width: '1rem',
                                  height: '1rem',
                                  marginRight: '0.5rem'
                                }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                Live Demo
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Project Form Modal */}
      {(showAddForm || editingProject) && (
        <ProjectForm
          project={editingProject}
          onClose={() => {
            setShowAddForm(false);
            setEditingProject(null);
          }}
          onSave={fetchProjects}
          token={token}
        />
      )}
    </div>
  );
};

export default AdminPanel;