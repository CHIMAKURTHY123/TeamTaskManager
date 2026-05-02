import React, { useEffect, useState } from 'react';
import { fetchTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import { fetchProjects } from '../services/projectService';
import { fetchUsers } from '../services/userService';
import { getUser } from '../services/authService';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [project, setProject] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('pending');
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  const loadCurrentUser = () => {
    setCurrentUser(getUser());
  };

  const loadTasks = async () => {
    try {
      const response = await fetchTasks();
      setTasks(response.data);
    } catch (err) {
      setError('Unable to load tasks');
    }
  };

  const loadProjects = async () => {
    try {
      const response = await fetchProjects();
      setProjects(response.data);
    } catch (err) {
      setError('Unable to load projects for task creation');
    }
  };

  const loadUsers = async () => {
    try {
      const response = await fetchUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Unable to load users for task assignment');
    }
  };

  useEffect(() => {
    loadTasks();
    loadProjects();
    loadUsers();
    loadCurrentUser();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createTask({ title, description, project, assignedTo, dueDate, status });
      setTitle('');
      setDescription('');
      setProject('');
      setAssignedTo('');
      setDueDate('');
      setStatus('pending');
      loadTasks();
    } catch (err) {
      setError('Unable to create task');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      setError('Unable to delete task');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateTask(id, { status: newStatus });
      loadTasks();
    } catch (err) {
      setError('Unable to update task status');
    }
  };

  return (
    <div className="page-grid">
      <div className="card">
        <div className="section-title">
          <div>
            <h2>Create new task</h2>
            <p className="small-text">Track work by project, assignee and due date.</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={handleCreate}>
          <div className="form-row">
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-row">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows="4" />
          </div>
          <div className="form-row">
            <label>Project</label>
            <select value={project} onChange={(e) => setProject(e.target.value)} required>
              <option value="">Select project</option>
              {projects.map((projectItem) => (
                <option key={projectItem._id} value={projectItem._id}>
                  {projectItem.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label>Assign To</label>
            <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
              <option value="">Unassigned</option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="pending-review">Pending Review</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="form-row">
            <label>Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          {error && <p style={{ color: '#dc2626' }}>{error}</p>}
          <button type="submit">Create Task</button>
        </form>
      </div>

      <div className="card">
        <div className="section-title">
          <div>
            <h2>Task board</h2>
            <p className="small-text">Review current work and manage tasks in one place.</p>
          </div>
        </div>
        <div className="table-wrapper">
          {tasks.length === 0 ? (
            <div className="empty-state">No tasks available. Create one to get started.</div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Project</th>
                  <th>Assignee</th>
                  <th>Creator</th>
                  <th>Status</th>
                  <th>Due</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task._id}>
                    <td>{task.title}</td>
                    <td>{task.project?.name || 'Unknown'}</td>
                    <td>{task.assignedTo?.name || 'Unassigned'}</td>
                    <td>{task.createdBy?.name || 'Unknown'}</td>
                    <td>
                      {(currentUser?.role === 'admin' || String(task.createdBy?._id) === currentUser?.id) ? (
                        <select
                          value={task.status}
                          onChange={(e) => handleStatusChange(task._id, e.target.value)}
                          style={{ padding: '6px 8px', borderRadius: '8px', border: '1px solid var(--border)' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="pending-review">Pending Review</option>
                          <option value="done">Done</option>
                        </select>
                      ) : (
                        <span className={`status-chip ${task.status.replace(' ', '-')}`}>
                          {task.status}
                        </span>
                      )}
                    </td>
                    <td>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</td>
                    <td>
                      {(currentUser?.role === 'admin' || String(task.createdBy?._id) === currentUser?.id) ? (
                        <button className="btn btn-danger" onClick={() => handleDelete(task._id)}>
                          Delete
                        </button>
                      ) : (
                        <span className="small-text">Creator only</span>
                      )}
                    </td>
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

export default TasksPage;
