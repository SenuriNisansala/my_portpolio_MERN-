import { useEffect, useState } from 'react';
import { api } from '../api.js';

const emptyForm = { title: '', description: '', technologies: '', link: '' };

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState(null); // { type: 'ok' | 'err', message }
  const [loading, setLoading] = useState(false);

  const loadProjects = () => {
    setLoading(true);
    api
      .getProjects()
      .then(setProjects)
      .catch((err) => setStatus({ type: 'err', message: err.message }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (authed) loadProjects();
  }, [authed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const { valid } = await api.checkAdminPassword(password);
      if (valid) setAuthed(true);
      else setAuthError('Incorrect password.');
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    try {
      if (editingId) {
        await api.updateProject(editingId, form);
        setStatus({ type: 'ok', message: 'Project updated.' });
      } else {
        await api.createProject(form);
        setStatus({ type: 'ok', message: 'Project saved.' });
      }
      resetForm();
      loadProjects();
    } catch (err) {
      setStatus({ type: 'err', message: err.message });
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      technologies: (project.technologies || []).join(', '),
      link: project.link || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await api.deleteProject(id);
      loadProjects();
    } catch (err) {
      setStatus({ type: 'err', message: err.message });
    }
  };

  if (!authed) {
    return (
      <div className="container">
        <div className="card card-pad admin-gate">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>admin/login.js</div>
          <h3 style={{ marginBottom: 18 }}>Admin access</h3>
          <form onSubmit={handleLogin}>
            <div className="field">
              <label htmlFor="password">password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
            </div>
            {authError && <div className="status-banner err">{authError}</div>}
            <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
              Enter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container block">
      <div className="section-head">
        <div className="eyebrow">admin/manage.js</div>
        <h2>Manage projects</h2>
      </div>

      {status && (
        <div className={`status-banner ${status.type === 'ok' ? 'ok' : 'err'}`}>
          {status.message}
        </div>
      )}

      <div className="card card-pad" style={{ marginBottom: 28 }}>
        <h3 style={{ marginBottom: 18 }}>{editingId ? 'Update project' : 'Add / update project'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="title">Project title</label>
            <input
              id="title"
              placeholder="Project title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Short project description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="technologies">Technologies (comma separated)</label>
            <input
              id="technologies"
              placeholder="React, MongoDB, Express"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="link">Project link</label>
            <input
              id="link"
              placeholder="https://github.com/username/project"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
            />
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              {editingId ? 'Save changes' : 'Save project'}
            </button>
            <button className="btn btn-ghost" type="button" onClick={resetForm}>
              Reset
            </button>
          </div>
        </form>
      </div>

      <div className="card card-pad">
        <h3 style={{ marginBottom: 4 }}>Projects</h3>
        {loading && <p style={{ marginTop: 14 }}>Loading…</p>}
        {!loading && projects.length === 0 && (
          <div className="empty-state" style={{ marginTop: 16 }}>No projects yet.</div>
        )}
        {!loading &&
          projects.map((project) => (
            <div className="admin-project-row" key={project._id}>
              <div>
                <h3>{project.title}</h3>
                <p style={{ marginTop: 6 }}>{project.description}</p>
                <div className="admin-project-row__meta">
                  {(project.technologies || []).join(', ')}
                  {project.link ? ` · ${project.link}` : ''}
                </div>
              </div>
              <div className="admin-project-row__actions">
                <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(project)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(project._id)}>Delete</button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
