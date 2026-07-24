export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.technologies?.length > 0 && (
        <div className="tag-row">
          {project.technologies.map((tech) => (
            <span className="tag" key={tech}>{tech}</span>
          ))}
        </div>
      )}
      {project.link && (
        <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
          view project →
        </a>
      )}
    </article>
  );
}
