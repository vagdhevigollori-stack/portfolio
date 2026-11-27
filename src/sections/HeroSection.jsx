import isConfiguredLink from '../utils/isConfiguredLink.js'

export default function HeroSection({ profile }) {
  const hasResume = profile.resume.enabled && isConfiguredLink(profile.resume.url)

  return (
    <section aria-labelledby="hero-title" className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span aria-hidden="true" className="status-dot" />{profile.availability}</p>
        <h1 id="hero-title">
          {profile.greeting} <span>{profile.name}</span>
        </h1>
        <p className="hero-role">{profile.headline}</p>
        <div className="hero-meta">
          <span><span aria-hidden="true">↗</span> {profile.location}</span>
          <span aria-hidden="true" className="meta-divider" />
          <span>{profile.program}</span>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            {profile.ui.viewProjects}<span aria-hidden="true">↗</span>
          </a>
          {hasResume && (
            <a className="button button-secondary" download href={profile.resume.url}>
              {profile.ui.downloadResume}<span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="hero-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-glow" />
        <div className="art-monogram">{profile.monogram}</div>
        <div className="art-caption"><span /> {profile.headline}</div>
      </div>
    </section>
  )
}
