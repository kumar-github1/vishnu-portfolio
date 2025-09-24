import { useState, useEffect } from 'react';
import { projectsApi } from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const data = await projectsApi.getAll();
        setProjects(data);
      } catch (err) {
        setError('Failed to load projects. Please try again later.');
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Get unique categories from projects
  const categories = ['All', ...new Set(projects.map(project => project.category))];

  // Filter projects by selected category
  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  if (loading) {
    return (
      <div className="page">
        <section className="section section-gray">
          <div className="container">
            <div className="text-center">
              <h1 className="section-title">Loading Projects...</h1>
              <div style={{ margin: '2rem 0' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  border: '5px solid #f3f3f3',
                  borderTop: '5px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  margin: '0 auto'
                }}></div>
              </div>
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
              <h1 className="section-title">Error Loading Projects</h1>
              <p className="text-gray mb-8">{error}</p>
              <button
                className="btn-primary"
                onClick={() => window.location.reload()}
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
          <h1 className="section-title">My Projects</h1>
          <p className="text-center text-gray mb-12" style={{ maxWidth: '48rem', margin: '0 auto 3rem auto' }}>
            Explore my portfolio of AI and machine learning projects that demonstrate practical
            applications of cutting-edge technologies in solving real-world problems.
          </p>

          {/* Category Filter */}
          <div className="flex justify-center gap-4 mb-12" style={{
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? "btn-primary" : "btn-secondary"}
                style={{
                  padding: '0.5rem 1.5rem',
                  fontSize: '0.875rem',
                  borderRadius: '9999px'
                }}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {filteredProjects.map((project) => (
              <div key={project.id} className="card card-hover" style={{ overflow: 'hidden' }}>
                <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '0' }}>
                  <div className="p-8" style={{
                    background: 'linear-gradient(135deg, #eff6ff 0%, #f3e8ff 100%)'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem'
                    }}>
                      <span className="tag tag-primary">
                        {project.category}
                      </span>
                      <span className="text-sm text-gray">{project.period}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-dark">{project.title}</h3>
                    <p className="text-gray mb-6">{project.description}</p>

                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem',
                      marginBottom: '1.5rem'
                    }}>
                      {(project.technologies || []).map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <a
                        href={project.githubLink || project.github || '#'}
                        className="text-gray"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          textDecoration: 'none',
                          transition: 'color 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                        onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                      >
                        <svg className="icon mr-2" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        Code
                      </a>
                      {((project.liveLink && project.liveLink !== "#") || (project.demo && project.demo !== "#")) && (
                        <a
                          href={project.liveLink || project.demo || '#'}
                          className="text-gray"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            textDecoration: 'none',
                            transition: 'color 0.3s ease'
                          }}
                          onMouseEnter={(e) => e.target.style.color = '#3b82f6'}
                          onMouseLeave={(e) => e.target.style.color = '#6b7280'}
                        >
                          <svg className="icon mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="p-8">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-dark" style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            width: '0.5rem',
                            height: '0.5rem',
                            backgroundColor: '#ef4444',
                            borderRadius: '50%',
                            marginRight: '0.75rem'
                          }}></div>
                          Problem Statement
                        </h4>
                        <p className="text-gray" style={{ lineHeight: '1.75' }}>{project.problem || 'No problem statement available.'}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-dark" style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            width: '0.5rem',
                            height: '0.5rem',
                            backgroundColor: '#3b82f6',
                            borderRadius: '50%',
                            marginRight: '0.75rem'
                          }}></div>
                          Solution Approach
                        </h4>
                        <p className="text-gray" style={{ lineHeight: '1.75' }}>{project.solution || 'No solution description available.'}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-dark" style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            width: '0.5rem',
                            height: '0.5rem',
                            backgroundColor: '#16a34a',
                            borderRadius: '50%',
                            marginRight: '0.75rem'
                          }}></div>
                          Key Achievements
                        </h4>
                        <ul className="grid" style={{ gridTemplateColumns: '1fr', gap: '0.5rem' }}>
                          {(project.achievements || []).map((achievement, index) => (
                            <li key={index} className="text-gray" style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              lineHeight: '1.75'
                            }}>
                              <svg className="icon text-green-500 mt-1 mr-2"
                                   style={{
                                     color: '#16a34a',
                                     marginTop: '0.25rem',
                                     marginRight: '0.5rem',
                                     flexShrink: 0
                                   }}
                                   fill="currentColor"
                                   viewBox="0 0 24 24">
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                              </svg>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-dark" style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{
                            width: '0.5rem',
                            height: '0.5rem',
                            backgroundColor: '#9333ea',
                            borderRadius: '50%',
                            marginRight: '0.75rem'
                          }}></div>
                          Impact & Results
                        </h4>
                        <p className="text-gray" style={{ lineHeight: '1.75' }}>{project.impact || 'No impact description available.'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-8 text-dark">Interested in Collaboration?</h2>
          <p className="text-lg text-gray mb-8">
            I'm always excited to work on innovative AI projects and explore new challenges
            in machine learning and data science.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
            <a
              href="mailto:vishnu2tensor2agent@gmail.com"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
            >
              Discuss a Project
            </a>
            <a
              href="https://github.com/vishnu-data"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              View All Code
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;