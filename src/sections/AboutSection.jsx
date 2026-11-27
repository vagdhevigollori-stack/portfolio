export default function AboutSection({ title, number, description, spokenLanguages, ui }) {
  return (
    <section aria-labelledby="about-title" className="content-section page-width" id="about">
      <div className="section-heading">
        <span aria-hidden="true" className="section-number">{number}</span>
        <h2 id="about-title">{title}</h2>
      </div>
      <div className="about-content">
        <p>{description}</p>
        <div className="spoken-languages">
          <h3>{ui.spokenLanguages}</h3>
          <ul className="tag-list">
            {spokenLanguages.map((language) => <li className="skill-tag" key={language}>{language}</li>)}
          </ul>
        </div>
      </div>
      <div aria-hidden="true" className="section-rule" />
    </section>
  )
}
