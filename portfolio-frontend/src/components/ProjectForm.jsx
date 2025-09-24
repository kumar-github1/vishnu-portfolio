import { useState, useEffect } from 'react';
import { projectsApi } from '../services/api';

const ProjectForm = ({ project, onClose, onSave, token }) => {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    period: '',
    technologies: '',
    description: '',
    achievements: '',
    problem: '',
    solution: '',
    impact: '',
    githubLink: '',
    liveLink: '',
    category: 'web'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (project) {
      setFormData({
        id: project.id || '',
        title: project.title || '',
        period: project.period || '',
        technologies: Array.isArray(project.technologies) 
          ? project.technologies.join(', ') 
          : project.technologies || '',
        description: project.description || '',
        achievements: Array.isArray(project.achievements)
          ? project.achievements.join('\n')
          : project.achievements || '',
        problem: project.problem || '',
        solution: project.solution || '',
        impact: project.impact || '',
        githubLink: project.githubLink || project.github || '',
        liveLink: project.liveLink || project.demo || '',
        category: project.category || 'web'
      });
    }
  }, [project]);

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

    try {
      // Prepare data for API
      const projectData = {
        ...formData,
        technologies: formData.technologies.split(',').map(t => t.trim()).filter(t => t),
        achievements: formData.achievements.split('\n').map(a => a.trim()).filter(a => a)
      };

      if (project) {
        // Update existing project
        await projectsApi.update(project.id, projectData, token);
      } else {
        // Create new project
        await projectsApi.create(projectData, token);
      }

      onSave();
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '0.5rem',
        padding: '2rem',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h2 className="text-2xl font-bold text-dark">
            {project ? 'Edit Project' : 'Add New Project'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#6b7280'
            }}
          >
            ×
          </button>
        </div>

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
            <label htmlFor="id" className="form-label">
              Project ID *
            </label>
            <input
              type="text"
              id="id"
              name="id"
              value={formData.id}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="e.g., project-1"
              disabled={!!project} // Disable editing ID for existing projects
            />
          </div>

          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Project title"
            />
          </div>

          <div className="grid grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="period" className="form-label">
                Period *
              </label>
              <input
                type="text"
                id="period"
                name="period"
                value={formData.period}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="e.g., Jan 2024 - Mar 2024"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category" className="form-label">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="form-input"
              >
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Development</option>
                <option value="data">Data Science</option>
                <option value="ai">AI/ML</option>
                <option value="devops">DevOps</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="technologies" className="form-label">
              Technologies *
            </label>
            <input
              type="text"
              id="technologies"
              name="technologies"
              value={formData.technologies}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="React, Node.js, MongoDB (comma separated)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="form-input"
              rows="3"
              placeholder="Brief description of the project"
            />
          </div>

          <div className="form-group">
            <label htmlFor="achievements" className="form-label">
              Key Achievements
            </label>
            <textarea
              id="achievements"
              name="achievements"
              value={formData.achievements}
              onChange={handleChange}
              className="form-input"
              rows="3"
              placeholder="Key achievements (one per line)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="problem" className="form-label">
              Problem Statement
            </label>
            <textarea
              id="problem"
              name="problem"
              value={formData.problem}
              onChange={handleChange}
              className="form-input"
              rows="2"
              placeholder="What problem does this project solve?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="solution" className="form-label">
              Solution
            </label>
            <textarea
              id="solution"
              name="solution"
              value={formData.solution}
              onChange={handleChange}
              className="form-input"
              rows="2"
              placeholder="How does your project solve the problem?"
            />
          </div>

          <div className="form-group">
            <label htmlFor="impact" className="form-label">
              Impact
            </label>
            <textarea
              id="impact"
              name="impact"
              value={formData.impact}
              onChange={handleChange}
              className="form-input"
              rows="2"
              placeholder="What impact did this project have?"
            />
          </div>

          <div className="grid grid-2" style={{ gap: '1rem' }}>
            <div className="form-group">
              <label htmlFor="githubLink" className="form-label">
                GitHub Link
              </label>
              <input
                type="url"
                id="githubLink"
                name="githubLink"
                value={formData.githubLink}
                onChange={handleChange}
                className="form-input"
                placeholder="https://github.com/username/project"
              />
            </div>

            <div className="form-group">
              <label htmlFor="liveLink" className="form-label">
                Live Demo Link
              </label>
              <input
                type="url"
                id="liveLink"
                name="liveLink"
                value={formData.liveLink}
                onChange={handleChange}
                className="form-input"
                placeholder="https://project-demo.com"
              />
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'flex-end',
            marginTop: '2rem'
          }}>
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
              style={{
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Saving...' : (project ? 'Update Project' : 'Create Project')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;