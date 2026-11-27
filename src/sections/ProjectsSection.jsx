import isConfiguredLink from '../utils/isConfiguredLink.js'

export default function ProjectsSection({ title, number, projects, ui }) {
  return (
    <section aria-labelledby="projects-title" className="content-section page-width" id="projects">
      <div className="section-heading">
        <span aria-hidden="true" className="section-number">{number}</span>
        <h2 id="projects-title">{title}</h2>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article aria-labelledby={`project-title-${index}`} className="project-card" key={project.title}>
            <div className="project-card-top">
              <span className="project-mark" aria-hidden="true">{project.title.slice(0, 1)}</span>
              <div className="project-meta">
                {project.collaboration && <span>{project.collaboration}</span>}
                {project.date && <span>{project.date}</span>}
              </div>
            </div>
            <h3 id={`project-title-${index}`}>{project.title}</h3>
            {project.description && <p>{project.description}</p>}
            <ul className="tag-list project-tags">
              {project.technologies.map((technology) => (
                <li className="skill-tag" key={technology}>{technology}</li>
              ))}
            </ul>
            {(isConfiguredLink(project.links?.demo) || isConfiguredLink(project.links?.source)) && (
              <div className="project-links">
                {isConfiguredLink(project.links?.demo) && (
                  <a href={project.links.demo} rel="noreferrer" target="_blank">
                    {ui.demo}<span aria-hidden="true">↗</span>
                  </a>
                )}
                {isConfiguredLink(project.links?.source) && (
                  <a href={project.links.source} rel="noreferrer" target="_blank">
                    {ui.source}<span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
      <div aria-hidden="true" className="section-rule" />
    </section>
  )
}
