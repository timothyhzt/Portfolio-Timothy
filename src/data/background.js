// Journey content lives here. Add images under public/background/ and use
// paths such as /background/first-project.png in the image field.
const background = {
  intro: {
    eyebrow: 'My Background',
    title: 'How I Got Here',
    description: 'TODO: Write a short introduction to your journey.'
  },
  milestones: [
    {
      id: 'starting-point',
      number: '01',
      label: 'Journey',
      title: 'Where It Started',
      summary: 'TODO: What first got you interested in programming or technology?',
      significance: 'TODO: Why was this an important starting point?',
      growth: 'TODO: What did this lead you to do or learn?',
      image: '',
      imageAlt: '',
      caption: '',
      relatedProject: null
    },
    {
      id: 'learning-to-build',
      number: '02',
      label: 'Journey',
      title: 'Learning to Build',
      summary: 'TODO: Describe an early experience where you started making things.',
      significance: 'TODO: Why did this experience matter?',
      growth: 'TODO: What did you learn or change afterward?',
      image: '',
      imageAlt: '',
      caption: '',
      relatedProject: null
    },
    {
      id: 'redemption',
      number: '03',
      label: 'Journey',
      title: 'Building Redemption',
      summary: 'TODO: Explain what starting Redemption represented.',
      significance: 'TODO: Why was this project important to your growth?',
      growth: 'TODO: What did Redemption make you learn or improve?',
      image: '',
      imageAlt: '',
      caption: '',
      relatedProject: 'redemption'
    },
    {
      id: 'minecraft-modding',
      number: '04',
      label: 'Journey',
      title: 'Exploring Minecraft Modding',
      summary: 'TODO: Explain why you started Minecraft modding.',
      significance: 'TODO: Why has this been meaningful?',
      growth: 'TODO: What new things has it exposed you to?',
      image: '',
      imageAlt: '',
      caption: '',
      relatedProject: 'minecraft-mod'
    }
  ],
  present: {
    label: 'You Are Here',
    title: 'Where I Am Now',
    description: 'TODO: Describe what you are currently focused on, building, and learning.',
    approach: 'TODO: What have previous experiences changed about how you approach development?',
    currentFocus: [
      { id: 'building', label: 'Building', projectId: 'redemption' },
      { id: 'exploring', label: 'Exploring', projectId: 'minecraft-mod' },
      { id: 'learning', label: 'Learning', description: 'TODO: What are you currently learning?' }
    ]
  },
  future: {
    label: 'Next',
    title: "Where I'm Going",
    summary: 'TODO: What kind of developer do you want to become?',
    growth: 'TODO: What do you want to get better at?',
    areasOfInterest: 'TODO: What areas interest you?',
    opportunities: 'TODO: What kinds of opportunities are you looking for?'
  },
  interests: []
};

export default background;
