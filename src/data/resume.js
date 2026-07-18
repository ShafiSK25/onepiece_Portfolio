// Resume data — One Piece themed
export const pirateProfile = {
  wantedTitle: 'WANTED',
  name: 'SHAIK ADAM SHAFI',
  epithet: '"Codewright of the Grand Line"',
  bounty: '₿ 107,000,000',
  origin: 'Hyderabad, East Blue',
  contact: {
    phone: '+91-8074055738',
    email: 'adamshafi95@gmail.com',
    linkedin: 'linkedin.com/in/shaik-adam-shafi-409157376',
  },
}

export const crewRole = {
  title: 'Full Stack Developer',
  crew: 'Straw Hat pirates',
  island: 'Hyderabad',
  voyage: 'Sep 2023 – Present',
  log: [
    'Built and shipped full-stack applications using the MERN stack across 3+ group projects, owning end-to-end feature delivery from API design to frontend integration.',
    'Led backend development, architecting RESTful APIs with JWT-based security, structured error handling, and clearly separated service layers.',
    'Conducted peer code reviews and practiced Agile/Scrum with sprint-based planning, enforcing reusability and separation of concerns across the codebase.',
  ],
}

export const crewSkills = {
  combat: ['Java', 'JavaScript (ES6+)', 'SQL'], // Languages
  df: ['HTML5', 'CSS3', 'React.js', 'Component-Based Architecture', 'Responsive Web Design'], // Frontend
  haki: ['Node.js', 'Express.js', 'Spring Boot', 'REST API Design', 'JWT Authentication'], // Backend
  database: ['MongoDB', 'MySQL'],
  nav: ['Git', 'GitHub', 'Postman', 'Maven'],
  doctrine: ['Agile (Scrum)', 'Code Reviews'],
}

export const bountyBoard = [
  {
    id: 'marketplace',
    name: 'Online Marketplace & Hospitality Platform',
    stack: 'React, Node.js, Express.js, MongoDB, JWT',
    bounty: '1,200,000',
    era: 'Jan 2026 – Present',
    description: [
      'Built a scalable MERN stack marketplace supporting product listings, booking workflows, and secure user onboarding with JWT-based auth middleware.',
      'Crafted a component-driven React frontend with adaptive layouts across breakpoints; structured backend with separated service layers for parallel development.',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud File Storage System',
    stack: 'Spring Boot, React, MySQL, REST API',
    bounty: '850,000',
    era: 'Dec 2025',
    description: [
      'Architected a cloud file manager with upload, download, deletion, and folder organization backed by Spring Boot REST endpoints and MySQL persistent storage.',
      'Secured all file operations behind a session-aware authentication layer; abstracted storage interface to support future AWS S3 migration with no API changes.',
    ],
  },
  {
    id: 'movie',
    name: 'Movie Ticket Booking Application',
    stack: 'Spring Boot, React, MySQL, REST API',
    bounty: '720,000',
    era: 'Aug 2025 – Dec 2025',
    description: [
      'Delivered a full-stack booking platform with secure login, real-time seat reservation, and CRUD APIs via Spring Boot; normalized MySQL schema to prevent concurrent double-booking.',
      'Assembled a React seat-selection UI with live availability feedback, reducing booking friction and improving overall user flow.',
    ],
  },
  {
    id: 'spotify',
    name: 'Spotify Clone (Frontend)',
    stack: 'React, CSS3, Responsive Web Design',
    bounty: '500,000',
    era: 'Jun 2024 – Aug 2024',
    description: [
      'Recreated a Spotify-inspired streaming UI in React with playlists, navigation, and a music player; extracted single-responsibility components to isolate state and UI logic.',
      'Leveraged CSS Flexbox and Grid for a fully fluid layout rendering consistently across all screen sizes.',
    ],
  },
]

export const education = {
  school: 'QIS College of Engineering and Technology',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  rank: 'Top 5% of the college cohort',
  coursework: 'DSA, OS, DBMS, Computer Networks, OOP',
  era: 'May 2023 – May 2027',
  sea: 'Andhra Pradesh, India',
}
