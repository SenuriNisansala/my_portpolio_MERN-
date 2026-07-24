import { useEffect, useState } from 'react';
import { api } from '../api.js';
import ProjectCard from '../components/ProjectCard.jsx';

const featuredProject = {
  title: 'Logistic Management System',
  description:
    'A comprehensive logistics management system built to streamline shipment tracking, inventory control, and delivery coordination across warehouses.',
  technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
  link: '',
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getProjects()
      .then(setProjects)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container block">
      <div className="section-head">
        <div className="eyebrow">projects</div>
        <h2>Projects</h2>
        <p style={{ marginTop: 10 }}>
          Browse my latest work and see the technologies I use to bring ideas to life.
        </p>
      </div>

      {loading && <p>Loading projects…</p>}

      {!loading && error && (
        <div className="status-banner err">
          Couldn&apos;t load projects: {error}. Is the API server running?
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <div className="empty-state">
          No projects yet — the featured project is shown below while you add more from the Admin page.
        </div>
      )}

      {!loading && !error && (
        <div className="projects-grid">
          <ProjectCard project={featuredProject} key="featured-project" />
          {projects.map((project) => (
            <ProjectCard project={project} key={project._id} />
          ))}
        </div>
      )}
    </div>
  );
}
