import React, { useEffect, useState } from 'react';
import { getProjectMembers } from '../services/contactService';

const MembersModal = ({ projectId, projectName, onClose }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMembers = async () => {
      setLoading(true);
      try {
        const response = await getProjectMembers(projectId);
        setMembers(response.data.members);
      } catch (err) {
        setError('Unable to load members');
      } finally {
        setLoading(false);
      }
    };

    loadMembers();
  }, [projectId]);

  return (
    <>
      {/* Injecting CSS directly into the file */}
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          backdrop-filter: blur(2px);
        }

        .modal-content {
          background: white;
          width: 95%;
          max-width: 450px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          animation: slideIn 0.3s ease-out;
        }

        @keyframes slideIn {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .modal-header {
          padding: 16px 20px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .modal-header h2 {
          margin: 0;
          font-size: 1.1rem;
          color: #1e293b;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #94a3b8;
          line-height: 1;
        }

        .modal-body {
          padding: 20px;
          max-height: 400px;
          overflow-y: auto;
        }

        .member-contact-card {
          display: flex;
          flex-direction: column;
          padding: 12px;
          border: 1px solid #f1f5f9;
          border-radius: 8px;
          margin-bottom: 10px;
          background: #fff;
          transition: border-color 0.2s;
        }

        .member-contact-card:hover {
          border-color: #cbd5e1;
        }

        .member-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 6px;
        }

        .member-avatar {
          background: #e2e8f0;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .member-name {
          font-weight: 600;
          color: #334155;
          font-size: 0.95rem;
        }

        .member-details span {
          font-size: 0.75rem;
          text-transform: uppercase;
          background: #f1f5f9;
          padding: 2px 6px;
          border-radius: 4px;
          color: #64748b;
        }

        .contact-link {
          font-size: 0.85rem;
          color: #3b82f6;
          text-decoration: none;
          margin-left: 47px;
        }

        .contact-link:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{projectName}</h2>
            <button className="modal-close" onClick={onClose}>✕</button>
          </div>
          <div className="modal-body">
            {loading && <p style={{ textAlign: 'center', color: '#64748b' }}>Loading members...</p>}
            {error && <p style={{ color: '#ef4444', textAlign: 'center' }}>{error}</p>}
            
            {!loading && members.length === 0 && (
              <p style={{ textAlign: 'center', color: '#94a3b8' }}>No members found.</p>
            )}

            <div className="members-contact-grid">
              {members.map((member) => (
                <div key={member._id} className="member-contact-card">
                  <div className="member-header">
                    <div className="member-avatar">👤</div>
                    <div className="member-details">
                      <div className="member-name">{member.name}</div>
                      <span>{member.role}</span>
                    </div>
                  </div>
                  <a href={`mailto:${member.email}`} className="contact-link">
                    {member.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MembersModal;