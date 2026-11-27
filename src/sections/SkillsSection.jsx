export default function SkillsSection({ title, number, groups }) {
  return (
    <section aria-labelledby="skills-title" className="content-section page-width" id="skills">
      <div className="section-heading">
        <span aria-hidden="true" className="section-number">{number}</span>
        <h2 id="skills-title">{title}</h2>
      </div>
      <div className="skills-grid">
        {groups.map((group) => (
          <article className="skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <ul className="tag-list">
              {group.items.map((skill) => <li className="skill-tag" key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div aria-hidden="true" className="section-rule" />
    </section>
  )
}
