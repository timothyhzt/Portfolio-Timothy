// Project content lives here. Add screenshots under public/projects/<project-id>/
// and enter their public paths below, such as /projects/redemption/hero.png.
const projects = [
  {
    id: 'redemption',
    title: 'Redemption',
    subtitle: 'A personalized planning app for long-term goals.',
    description: 'A planning app that turns long-term goals into practical schedules.',
    status: 'In Development',
    projectType: 'Personal project',
    role: 'TODO: Describe your role.',
    started: 'TODO: Add a start date.',
    technologies: ['React', 'TypeScript'],
    plannedTechnologies: ['Django', 'Python', 'SQL'],
    links: {
      github: 'https://github.com/timothyhzt/Project-Redemption',
      demo: ''
    },
    heroImage: '',
    heroImageAlt: '',
    overview: 'A planning app that turns long-term goals into practical schedules.',
    motivation: 'TODO: Explain why you decided to build Redemption.',
    technical: {
      summary: 'The current interface is built with React and TypeScript.',
      architecture: 'TODO: Describe the architecture when it is established.',
      data: 'TODO: Describe how the project handles data.',
      other: []
    },
    // Copy an object to add a verified feature; image is optional.
    features: [
      // { title: 'TODO: Feature name', description: 'TODO: What it does.', image: '', alt: '' }
    ],
    // Copy an object per challenge; empty fields and entries are hidden.
    challenges: [
      // { title: 'TODO: Challenge', problem: 'TODO: What happened?', solution: 'TODO: How you addressed it.', lesson: 'TODO: What you learned.' }
    ],
    learning: [],
    futurePlans: ['Django, Python, and SQL are planned for the next system.'],
    // Add images under public/projects/redemption/ and reference them here.
    gallery: [
      // { src: '/projects/redemption/feature-1.png', alt: 'TODO: Describe the screenshot.', caption: '' }
    ],
    // Copy an entry to record a project milestone.
    buildLog: [
      // { date: 'YYYY-MM-DD', title: 'TODO: Milestone', description: 'TODO: What changed?' }
    ]
  },
  {
    id: 'minecraft-mod',
    title: 'Minecraft Mod',
    subtitle: 'TODO: Add a short description of the mod.',
    description: 'TODO: Explain what the mod does.',
    status: 'In Development',
    projectType: 'Minecraft mod',
    role: 'TODO: Describe your role.',
    started: 'TODO: Add a start date.',
    technologies: [],
    plannedTechnologies: [],
    links: {
      github: '',
      demo: ''
    },
    heroImage: '',
    heroImageAlt: '',
    overview: 'TODO: Describe the mod and its current status.',
    motivation: 'TODO: Explain why you are making the mod.',
    technical: {
      summary: '',
      architecture: '',
      data: '',
      other: []
    },
    // Add confirmed mechanics, items, blocks, entities, or systems here.
    features: [
      // { title: 'TODO: Feature name', description: 'TODO: What it does.', image: '', alt: '' }
    ],
    // Copy an object per challenge; empty fields and entries are hidden.
    challenges: [
      // { title: 'TODO: Challenge', problem: 'TODO: What happened?', solution: 'TODO: How you addressed it.', lesson: 'TODO: What you learned.' }
    ],
    learning: [],
    futurePlans: [],
    // Add images under public/projects/minecraft-mod/ and reference them here.
    gallery: [
      // { src: '/projects/minecraft-mod/feature-1.png', alt: 'TODO: Describe the screenshot.', caption: '' }
    ],
    // Copy an entry to record a project milestone.
    buildLog: [
      // { date: 'YYYY-MM-DD', title: 'TODO: Milestone', description: 'TODO: What changed?' }
    ]
  }
];

export default projects;
