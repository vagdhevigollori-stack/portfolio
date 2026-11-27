const profile = {
  name: 'Gollori Vagdhevi',
  headline: 'Full-Stack Developer (MERN)',
  location: 'Visakhapatnam',
  availability: 'Open to internships and full-time roles',
  program: 'Aarohan AI Fellowship 2026',
  greeting: 'Hi, I’m',
  monogram: 'gv',
  metaDescription:
    'Portfolio of Gollori Vagdhevi, Full-Stack Developer (MERN), based in Visakhapatnam and open to internships and full-time roles.',
  about:
    'Self-motivated aspiring full-stack developer interested in web development and emerging technologies. Quick learner and team player seeking practical experience.',
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  sectionTitles: {
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    education: 'Education',
    contact: 'Contact',
  },
  sectionNumbers: {
    about: '01',
    skills: '02',
    projects: '03',
    education: '04',
    contact: '05',
  },
  skillGroups: [
    { name: 'Languages', items: ['HTML', 'CSS', 'JavaScript', 'Python'] },
    { name: 'Frameworks', items: ['React.js', 'Node.js', 'Express.js'] },
    { name: 'Database', items: ['MongoDB'] },
  ],
  projects: [
    {
      title: 'Tribal Culture, A Cultural Heritage Website',
      collaboration: 'solo',
      date: 'Sep 2026',
      description:
        'Promotes awareness of tribal traditions, food, clothing, dance and festivals.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React.js',
        'Node.js',
        'Express.js',
        'MongoDB',
      ],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'TODO_REPO_URL',
      },
    },
    {
      title: 'Aarogya-drishti',
      collaboration: 'Fork',
      technologies: ['JavaScript', 'CSS', 'TypeScript', 'HTML'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/Aarogya-drishti',
      },
    },
    {
      title: 'ITDA',
      collaboration: 'Fork',
      technologies: ['HTML', 'JavaScript', 'CSS'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/ITDA',
      },
    },
    {
      title: 'ITDA-MERN-STACK',
      collaboration: 'GitHub repository',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/ITDA-MERN-STACK',
      },
    },
    {
      title: 'Nutrition-Project',
      collaboration: 'Fork',
      technologies: ['TypeScript', 'CSS', 'JavaScript', 'HTML'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/Nutrition-Project',
      },
    },
    {
      title: 'ONLINE-QUIZE-APP-',
      collaboration: 'GitHub repository',
      technologies: ['JavaScript', 'CSS', 'HTML'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/ONLINE-QUIZE-APP-',
      },
    },
    {
      title: 'Visit',
      collaboration: 'GitHub repository',
      technologies: ['HTML', 'CSS'],
      links: {
        demo: 'TODO_DEMO_URL',
        source: 'https://github.com/vagdhevigollori-stack/Visit',
      },
    },
  ],
  education: [
    {
      degree: 'B.Sc. Computer Science',
      institution: 'Siddardha Degree College',
      affiliation: 'affiliated with Andhra University',
      dates: 'Aug 2022 - Apr 2025',
      cgpa: '7.28',
    },
  ],
  spokenLanguages: ['Telugu', 'English'],
  contactForm: {
    labels: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      honeypot: 'Website',
    },
    submit: 'Send message',
    submitting: 'Sending…',
    slowSending: 'Thanks for waiting. The free server may take a little longer to wake up; your message is still sending.',
    success: 'Thank you. Your message has been sent.',
    failure: 'Your message could not be sent. Please try again later.',
    validation: {
      nameMin: 'Enter at least 2 characters.',
      nameMax: 'Use 80 characters or fewer.',
      emailInvalid: 'Enter a valid email address.',
      emailMax: 'Use 254 characters or fewer.',
      messageMin: 'Enter at least 10 characters.',
      messageMax: 'Use 5000 characters or fewer.',
      fallback: 'Check this field and try again.',
    },
  },
  links: {
    email: 'TODO_EMAIL',
    github: 'https://github.com/vagdhevigollori-stack',
    linkedin: 'https://www.linkedin.com/in/vagdhevi-gollori-727543416',
  },
  resume: {
    enabled: false,
    url: '/resume.pdf',
  },
  ui: {
    viewProjects: 'View Projects',
    downloadResume: 'Download Resume',
    backToTop: 'Back to top',
    skipToContent: 'Skip to content',
    navigationLabel: 'Main navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    switchToLight: 'Switch to light theme',
    switchToDark: 'Switch to dark theme',
    demo: 'Live demo',
    source: 'Source code',
    cgpa: 'CGPA',
    spokenLanguages: 'Spoken languages',
    home: 'Home',
    personName: 'Name',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
}

export default profile
