import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { contactsApi } from '../services/api';
import { Link } from 'react-router-dom';

const ContactsAdmin = () => {
  const { token } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await contactsApi.getAll(token);
      setContacts(data);
    } catch (err) {
      setError('Failed to load contacts');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleStatusUpdate = async (contactId, newStatus) => {
    try {
      await contactsApi.updateStatus(contactId, newStatus, token);
      // Update local state
      setContacts(contacts.map(contact => 
        contact._id === contactId 
          ? { ...contact, status: newStatus }
          : contact
      ));
    } catch (err) {
      console.error('Error updating contact status:', err);
      alert('Failed to update contact status');
    }
  };

  const handleDelete = async (contactId) => {
    if (!confirm('Are you sure you want to delete this contact message?')) {
      return;
    }

    try {
      await contactsApi.delete(contactId, token);
      setContacts(contacts.filter(contact => contact._id !== contactId));
    } catch (err) {
      console.error('Error deleting contact:', err);
      alert('Failed to delete contact message');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'unread':
        return { backgroundColor: '#fef3c7', color: '#92400e' };
      case 'read':
        return { backgroundColor: '#dbeafe', color: '#1e40af' };
      case 'replied':
        return { backgroundColor: '#dcfce7', color: '#166534' };
      default:
        return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="page">
        <section className="section section-gray">
          <div className="container">
            <div className="text-center">
              <h1 className="section-title">Loading Contact Messages...</h1>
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
              <h1 className="section-title">Error</h1>
              <p className="text-gray">{error}</p>
              <Link to="/admin" className="btn-primary" style={{ textDecoration: 'none' }}>
                Back to Admin Panel
              </Link>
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
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <h1 className="section-title">Contact Messages Management</h1>
            <Link
              to="/admin"
              className="btn-secondary"
              style={{ textDecoration: 'none' }}
            >
              ← Back to Admin Panel
            </Link>
          </div>

          {/* Welcome Card */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #e0f2fe 0%, #b3e5fc 100%)'
            }}>
              <h2 className="text-xl font-semibold mb-2 text-dark">
                📧 Contact Messages ({contacts.length})
              </h2>
              <p className="text-gray">
                Manage contact form submissions from your portfolio visitors.
              </p>
            </div>
          </div>

          {/* Contacts List */}
          <div className="card">
            <div style={{ padding: '1.5rem' }}>
              {contacts.length === 0 ? (
                <div className="text-center" style={{ padding: '3rem' }}>
                  <p className="text-gray">No contact messages found.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {contacts.map((contact) => (
                    <div key={contact._id} className="card">
                      <div style={{ padding: '1.5rem' }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '1rem'
                        }}>
                          <div style={{ flex: 1 }}>
                            <h3 className="text-lg font-semibold text-dark mb-2">
                              {contact.subject}
                            </h3>
                            <div style={{
                              display: 'flex',
                              gap: '1rem',
                              marginBottom: '0.5rem',
                              flexWrap: 'wrap'
                            }}>
                              <span className="text-sm text-gray">
                                <strong>From:</strong> {contact.name}
                              </span>
                              <span className="text-sm text-gray">
                                <strong>Email:</strong> {contact.email}
                              </span>
                              <span className="text-sm text-gray">
                                <strong>Date:</strong> {formatDate(contact.createdAt)}
                              </span>
                            </div>
                            <span
                              style={{
                                padding: '0.25rem 0.75rem',
                                borderRadius: '9999px',
                                fontSize: '0.75rem',
                                fontWeight: '500',
                                textTransform: 'capitalize',
                                ...getStatusColor(contact.status)
                              }}
                            >
                              {contact.status}
                            </span>
                          </div>
                          
                          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                            <select
                              value={contact.status}
                              onChange={(e) => handleStatusUpdate(contact._id, e.target.value)}
                              style={{
                                padding: '0.5rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.375rem',
                                fontSize: '0.875rem'
                              }}
                            >
                              <option value="unread">Unread</option>
                              <option value="read">Read</option>
                              <option value="replied">Replied</option>
                            </select>
                            
                            <button
                              onClick={() => handleDelete(contact._id)}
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

                        <div style={{
                          padding: '1rem',
                          backgroundColor: '#f9fafb',
                          borderRadius: '0.5rem',
                          border: '1px solid #e5e7eb'
                        }}>
                          <p className="text-dark" style={{ whiteSpace: 'pre-wrap' }}>
                            {contact.message}
                          </p>
                        </div>

                        <div style={{
                          display: 'flex',
                          gap: '1rem',
                          marginTop: '1rem'
                        }}>
                          <a
                            href={`mailto:${contact.email}?subject=Re: ${contact.subject}`}
                            className="text-blue-600"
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
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Reply via Email
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactsAdmin;