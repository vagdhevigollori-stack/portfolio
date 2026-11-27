export default function EducationSection({ title, number, education, ui }) {
  return (
    <section aria-labelledby="education-title" className="content-section page-width" id="education">
      <div className="section-heading">
        <span aria-hidden="true" className="section-number">{number}</span>
        <h2 id="education-title">{title}</h2>
      </div>
      <ol className="education-timeline">
        {education.map((item) => (
          <li className="education-entry" key={`${item.degree}-${item.dates}`}>
            <span aria-hidden="true" className="timeline-marker" />
            <article className="education-card">
              <p className="education-dates">{item.dates}</p>
              <h3>{item.degree}</h3>
              <p className="education-institution">{item.institution}</p>
              <p className="education-affiliation">{item.affiliation}</p>
              <p className="education-grade"><span>{ui.cgpa}</span> {item.cgpa}</p>
            </article>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="section-rule" />
    </section>
  )
}
