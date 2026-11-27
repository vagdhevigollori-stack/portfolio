import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import useTheme from './hooks/useTheme.js'
import AboutSection from './sections/AboutSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import EducationSection from './sections/EducationSection.jsx'
import HeroSection from './sections/HeroSection.jsx'
import ProjectsSection from './sections/ProjectsSection.jsx'
import SkillsSection from './sections/SkillsSection.jsx'
import profile from './data/profile.js'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a className="skip-link" href="#main-content">{profile.ui.skipToContent}</a>
      <Navbar
        name={profile.name}
        monogram={profile.monogram}
        navigation={profile.navigation}
        theme={theme}
        ui={profile.ui}
        onThemeToggle={toggleTheme}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection profile={profile} />
        <AboutSection
          description={profile.about}
          number={profile.sectionNumbers.about}
          spokenLanguages={profile.spokenLanguages}
          title={profile.sectionTitles.about}
          ui={profile.ui}
        />
        <SkillsSection
          groups={profile.skillGroups}
          number={profile.sectionNumbers.skills}
          title={profile.sectionTitles.skills}
        />
        <ProjectsSection
          number={profile.sectionNumbers.projects}
          projects={profile.projects}
          title={profile.sectionTitles.projects}
          ui={profile.ui}
        />
        <EducationSection
          education={profile.education}
          number={profile.sectionNumbers.education}
          title={profile.sectionTitles.education}
          ui={profile.ui}
        />
        <ContactSection
          number={profile.sectionNumbers.contact}
          title={profile.sectionTitles.contact}
          formCopy={profile.contactForm}
          links={profile.links}
          ui={profile.ui}
        />
      </main>

      <Footer name={profile.name} monogram={profile.monogram} ui={profile.ui} />
    </>
  )
}
