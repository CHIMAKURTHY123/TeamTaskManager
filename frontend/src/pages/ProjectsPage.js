import React, { useEffect, useState } from 'react';
import { fetchProjects, createProject, updateProject, deleteProject } from '../services/projectService';
import { fetchUsers } from '../services/userService';
import { getUser } from '../services/authService';
import MembersModal from '../components/MembersModal';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedProjectForMembers, setSelectedProjectForMembers] = useState(null);

  const loadProjects = async () => {
    try {
      const response = await fetchProjects();
      setProjects(response.data);
    } catch (err) {
      setError('Unable to load projects');
    }
  };

  const loadCurrentUser = () => {
    setCurrentUser(getUser());
  };

  const loadUsers = async () => {
    try {
      const response = await fetchUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Unable to load users');
    }
  };

  useEffect(() => {
    loadProjects();
    loadUsers();
    loadCurrentUser();
  }, []);

  const handleToggleMember = (userId) => {
    setSelectedMembers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createProject({ name, description, members: selectedMembers });
      setName('');
      setDescription('');
      setSelectedMembers([]);
      loadProjects();
    } catch (err) {
      setError('Unable to create project');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      loadProjects();
    } catch (err) {
      setError('Unable to delete project');
    }
  };

  const handleStatusChange = async (id, value) => {
    try {
      await updateProject(id, { status: value });
      loadProjects();
    } catch (err) {
      setError('Unable to update project status');
    }
  };

  return (
    <div className="page-grid">
      <div className="card">
        <div className="section-title">
          <div>
            <h2>Create new project</h2>
            <p className="small-text">Add a project and assign team members quickly.</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={handleCreate}>
          <div className="form-row">
            <label>Project Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" />
          </div>
          <div className="form-row">
            <label>Team members</label>
            <div className="members-grid">
              {users.length === 0 && <p className="small-text">No users available yet.</p>}
              {users.map((user) => (
                <label key={user._id} className="member-card">
                  <input
                    type="checkbox"
                    checked={selectedMembers.includes(user._id)}
                    onChange={() => handleToggleMember(user._id)}
                  />
                  <div className="member-info">
                    <span className="member-name">{user.name}</span>
                    <span className="member-role">{user.role}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
          {error && <p style={{ color: '#dc2626' }}>{error}</p>}
          <button type="submit">Create Project</button>
        </form>
      </div>

      <div className="card">
        <div className="section-title">
          <div>
            <h2>Project list</h2>
            <p className="small-text">View project details, owner, status, and team members.</p>
          </div>
        </div>
        <div className="table-wrapper">
          {projects.length === 0 ? (
            <div className="empty-state">No projects found. Create your first project.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Owner</th>
                  <th>Status</th>
                  <th>Members</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project._id}>
                    <td>{project.name}</td>
                    <td>{project.owner?.name || '—'}</td>
                    <td>
                      {currentUser?.role === 'admin' ? (
                        <select
                          value={project.status || 'active'}
                          onChange={(e) => handleStatusChange(project._id, e.target.value)}
                        >
                          <option value="active">Active</option>
                          <option value="paused">Paused</option>
                          <option value="completed">Completed</option>
                          <option value="archived">Archived</option>
                        </select>
                      ) : (
                        <span className={`status-chip ${project.status}`}>
                          {project.status || 'active'}
                        </span>
                      )}
                    </td>
                    <td>{project.members?.map((member) => member.name).join(', ') || 'None'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn" style={{ padding: '8px 12px', fontSize: '0.85rem' }} onClick={() => setSelectedProjectForMembers(project)}>
                          View Members
                        </button>
                        {(currentUser?.role === 'admin' || String(project.owner?._id) === currentUser?.id) ? (
                          <button className="btn btn-danger" style={{ padding: '8px 12px', fontSize: '0.85rem' }} onClick={() => handleDelete(project._id)}>
                            Delete
                          </button>
                        ) : (
                          <span className="small-text">Owner/Admin only</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      {selectedProjectForMembers && (
        <MembersModal
          projectId={selectedProjectForMembers._id}
          projectName={selectedProjectForMembers.name}
          onClose={() => setSelectedProjectForMembers(null)}
        />
      )}
    </div>
  );
};

export default ProjectsPage;
