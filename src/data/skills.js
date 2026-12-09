// Skill levels: Strong, Comfortable, Familiar, or Learning.
// Use a TODO level when you want to decide later; the page will show "Level to confirm".
const skills = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    level: 'TODO: Review and choose a level.',
    description: 'Used in the portfolio components and browser interactions.',
    concepts: ['ES modules', 'Event handling'],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    level: 'Learning',
    description: 'Listed as a current technology for Redemption.',
    concepts: [],
    projects: ['redemption'],
    currentlyLearning: true,
    learningDescription: 'TODO: Explain what you are learning and why.',
    recentlyUsed: false
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    level: 'Learning',
    description: 'Listed as a learning focus and planned for Redemption’s next system.',
    concepts: [],
    projects: ['redemption'],
    currentlyLearning: true,
    learningDescription: 'TODO: Explain what you are learning and why.',
    recentlyUsed: false
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Languages',
    level: 'Learning',
    description: 'Listed as a learning focus and planned for Redemption’s next system.',
    concepts: [],
    projects: ['redemption'],
    currentlyLearning: true,
    learningDescription: 'TODO: Explain what you are learning and why.',
    recentlyUsed: false
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frameworks & Libraries',
    level: 'Learning',
    description: 'Used in this portfolio and listed as Redemption’s current interface technology.',
    concepts: ['Function components', 'Hooks', 'State and effects'],
    projects: ['redemption'],
    currentlyLearning: true,
    learningDescription: 'TODO: Explain what you are learning and why.',
    recentlyUsed: false
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Frameworks & Libraries',
    level: 'Learning',
    description: 'Listed as a learning focus and planned for Redemption’s next system.',
    concepts: [],
    projects: ['redemption'],
    currentlyLearning: true,
    learningDescription: 'TODO: Explain what you are learning and why.',
    recentlyUsed: false
  },
  {
    id: 'gsap',
    name: 'GSAP',
    category: 'Frameworks & Libraries',
    level: 'TODO: Review and choose a level.',
    description: 'Used for puzzle and route-transition animations in this portfolio.',
    concepts: ['Timelines', 'Tweens', 'ScrollTrigger'],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Foundations',
    level: 'TODO: Review and choose a level.',
    description: 'Used for the page structure and semantic markup in this portfolio.',
    concepts: ['Semantic elements', 'ARIA labels'],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Foundations',
    level: 'TODO: Review and choose a level.',
    description: 'Used for site styling, responsive layouts, and motion preferences.',
    concepts: ['Responsive layouts', 'CSS custom properties', 'Media queries', 'Reduced motion'],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Tools & Platforms',
    level: 'TODO: Review and choose a level.',
    description: 'Configured for the portfolio’s development server and production build.',
    concepts: ['Development server', 'Production build'],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools & Platforms',
    level: 'TODO: Review and choose a level.',
    description: 'This portfolio is maintained in a Git repository.',
    concepts: [],
    projects: [],
    currentlyLearning: false,
    learningDescription: '',
    recentlyUsed: false
  }
];

export default skills;
