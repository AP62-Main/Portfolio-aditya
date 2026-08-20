export const projectCategories = ['ALL', 'FULL STACK', 'AI', 'WEB', 'OTHER'];

export const projects = [
  {
    id: '01',
    name: 'GYMFLOW',
    category: 'FULL STACK',
    description:
      'Multi-user fitness equipment scheduling system with live availability and session tracking.',
    features: [
      'Real-time equipment availability',
      'Check-in / check-out flow',
      'Session tracking with live timers',
      'JWT authentication',
      'Real-time updates via Socket.IO',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT'],
    github: '',
    live: '',
  },
  {
    id: '02',
    name: 'CAMPUS EQUIPMENT SHARING',
    category: 'FULL STACK',
    description:
      'A graph-based system for discovering and sharing campus equipment between students and departments.',
    features: [
      'Graph data model for equipment and ownership relationships',
      'GraphQL API layer over Neo4j',
      'Relationship-driven discovery and search',
    ],
    stack: ['GraphQL', 'Neo4j', 'Node.js', 'React'],
    github: '',
    live: '',
  },
  {
    id: '03',
    name: 'EDVANCE',
    category: 'AI',
    description:
      "An AI-powered learning path generation platform that adapts to a learner's goals and pace.",
    features: [
      'Gemini-powered path generation',
      'Firebase-backed user progress',
      'Adaptive recommendations',
    ],
    stack: ['Firebase', 'Gemini / AI', 'React'],
    github: '',
    live: '',
  },
  {
    id: '04',
    name: 'ELEVATEPLAY',
    category: 'WEB',
    description:
      'Sports scouting and performance tracking platform built to help players and scouts track development over time.',
    features: [
      'Player performance profiles',
      'Scouting-focused search and comparison',
      'Progress tracking over a season',
    ],
    stack: ['React', 'Node.js', 'MongoDB'],
    github: '',
    live: '',
  },
  {
    id: '05',
    name: 'LUMI',
    category: 'OTHER',
    description:
      'An AR jewelry try-on concept using face and marker tracking, paired with AI-driven style recommendations.',
    features: [
      'Face / marker tracking',
      'AR overlay',
      'AI-assisted product recommendations',
      'Browser-based AR experimentation',
    ],
    stack: ['React', 'AR / Tracking', 'AI'],
    github: '',
    live: '',
  },
  {
    id: '06',
    name: 'NAUKRI CLONE',
    category: 'FULL STACK',
    description:
      'A full-stack job portal clone covering listings, applications, and employer/candidate roles.',
    features: [
      'Job listings',
      'Application flow',
      'Role-based access',
      'Authentication',
      'Profile management',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: '',
    live: '',
  },
];
