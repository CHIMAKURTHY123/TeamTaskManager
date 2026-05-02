import React, { useEffect, useState } from 'react';
import { getAllContacts } from '../services/contactService';
import { getUser } from '../services/authService';

const ContactsPage = () => {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState('');
  const currentUser = getUser();

  useEffect(() => {
    if (currentUser?.role !== 'admin') {
      setError('Only admins can access this page');
      return;
    }

    const loadContacts = async () => {
      try {
        const response = await getAllContacts();
        setContacts(response.data);
      } catch (err) {
        setError('Unable to load contacts');
      }
    };

    loadContacts();
  }, [currentUser]);

  if (currentUser?.role !== 'admin') {
    return (
      <div className="page-grid">
        <div className="card">
          <div className="error-state">
            <p style={{ color: '#dc2626' }}>Access Denied: Only admins can view this page.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-grid">
      <div style={{ gridColumn: '1 / -1' }} className="card">
        <div className="section-title">
          <div>
            <h2>📋 All Contacts</h2>
            <p className="small-text">View all team members and their contact information.</p>
          </div>
        </div>
        <div className="table-wrapper">
          {contacts.length === 0 ? (
            <div className="empty-state">No contacts available.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact._id}>
                    <td>{contact.name}</td>
                    <td>
                      <a href={`mailto:${contact.email}`} style={{ color: '#4338ca', textDecoration: 'underline' }}>
                        {contact.email}
                      </a>
                    </td>
                    <td>
                      <span className={`status-chip ${contact.role}`}>
                        {contact.role}
                      </span>
                    </td>
                    <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
