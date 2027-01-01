// Verified CV content only. The admin dashboard can replace this at runtime
// with database content; this file is also the safe offline fallback.
export const profile = {
  name: 'Muhammad Hammad Matloob',
  title: 'Software Engineer & Digital Creator',
  availability: 'Available for freelance & full-time opportunities',
  heroDescription:
    'I build modern web experiences, develop responsive applications, and transform creative ideas into powerful digital solutions.',
  about:
    "I'm Muhammad Hammad Matloob, a Software Engineering graduate passionate about frontend development, full stack technologies, and UI/UX design. I enjoy building responsive web applications and creating modern, user-friendly digital experiences.",
  location: 'Wah Cantt, Punjab, Pakistan',
  education: 'BS Software Engineering',
  university: 'University of Haripur',
  email: 'malikhammad90257@gmail.com',
  phone: '+92 347 5647165',
  linkedin: 'https://linkedin.com/in/muhammad-hammad-702330414',
  // Add these URLs in Admin > Content when available. Empty links are hidden,
  // so the portfolio never sends visitors to an invented profile.
  github: '',
  facebook: '',
  youtube: '',
  interests: [
    'Frontend Development',
    'Full Stack Development',
    'UI/UX Design',
    'Framer Development',
    'Digital Product Design'
  ]
};

export const skillGroups = [
  {
    category: 'Frontend Development',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design']
  },
  {
    category: 'Backend & Full Stack',
    skills: ['Node.js', 'Express.js', 'Database Systems']
  },
  {
    category: 'UI/UX Design',
    skills: ['Figma', 'Framer', 'Wireframing', 'Prototyping']
  },
  {
    category: 'AI & Machine Learning',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Agentic AI', 'Prompt Engineering']
  },
  {
    category: 'Programming & Additional Skills',
    skills: ['Flutter', 'Python', 'Oracle APEX', 'SQL', 'PL/SQL']
  }
];

// Add future projects here for the static fallback, or preferably through
// Admin > Projects so they are stored in MongoDB. Supported fields:
// title, category, institution, description, technologies[], imageUrl,
// liveUrl, githubUrl, featured, order.
export const projects = [
  {
    id: 'resumeforge',
    title: 'ResumeForge — AI-Powered Resume Builder',
    category: 'Full Stack Web App',
    institution: 'Personal Portfolio Project',
    description:
      'An AI-powered resume builder SaaS for creating professional, ATS-friendly resumes: an 8-step builder with autosave, live A4 preview across 14 templates, an AI assistant for summaries, content improvement, job-description analysis and cover letters, an ATS checker with an estimated guidance score, PDF export, and a role-based admin dashboard.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AI Integration'],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true
  },
  {
    id: 'flightforge-configurator',
    title: 'FlightForge — Flight Controller Configurator',
    category: 'Developer Tool',
    institution: 'Personal Portfolio Project',
    description:
      'A flight controller configurator with a live 3D drone model, setup, PID tuning, receiver, motors, modes and CLI tools. It supports connecting Betaflight and INAV boards through Web Serial and MSP, and includes a mobile gyro demo for checking configuration by tilting a phone.',
    technologies: ['React', 'TypeScript', 'Three.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Web Serial', 'MSP'],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true
  },
  {
    id: 'hammadspace',
    title: 'Hammad — Personal Digital Universe',
    category: 'Full Stack Web App',
    institution: 'Personal Portfolio Project',
    description:
      'A premium cosmic full-stack portfolio with an orbiting Skills Galaxy, dynamic project missions, experience timeline, contact messages and a protected admin dashboard for managing portfolio content.',
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true
  },
  {
    id: 'object-scanner-text-reader',
    title: 'Object Scanner & Text Reader',
    category: 'Final Year Project',
    institution: 'University of Haripur',
    description:
      'Developed a cross-platform mobile application in Flutter as the BS Software Engineering final year project. Built core features for object scanning and text reading with a clean, user-friendly mobile interface.',
    technologies: ['Flutter'],
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    featured: true
  }
];

export const experience = [
  {
    title: 'Figma UI/UX Designer & Framer Developer',
    company: 'Turing Studio',
    location: '',
    duration: 'May 2026 – September 2026',
    responsibilities: [
      'Designed user-centered wireframes, high-fidelity mockups and interactive prototypes in Figma for web projects.',
      'Developed and launched responsive Framer websites with smooth animations, interactions and CMS-based content.'
    ]
  },
  {
    title: 'Frontend Developer',
    company: 'embedINN Pvt. Ltd.',
    location: 'Islamabad, Pakistan',
    duration: 'August 2025 – April 2026',
    responsibilities: [
      'Developed responsive web interfaces using HTML, CSS, JavaScript, React and Bootstrap.',
      'Built reusable React components and modern responsive layouts for consistent, maintainable UI.'
    ]
  },
  {
    title: 'IT Intern',
    company: 'LTE',
    location: 'Wah Cantt, Pakistan',
    duration: 'June 2025 – July 2025',
    responsibilities: [
      'Gained exposure to IT systems, professional workflows and company operations across multiple departments.'
    ]
  },
  {
    title: 'Web Development Intern',
    company: 'Ranking Grow LLC',
    location: '',
    duration: 'July 2024 – September 2024',
    responsibilities: [
      'Built and maintained responsive websites using HTML, CSS and JavaScript.',
      'Worked on page structure, modern styling, debugging, navigation and website updates.'
    ]
  }
];

export const education = [
  {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'University of Haripur, Pakistan',
    duration: '2020 – 2025',
    result: 'CGPA: 2.61 / 4.00'
  },
  {
    degree: 'Diploma of Associate Engineer (DAE), Electrical Technology',
    institution: 'Punjab Board of Technical Education, Lahore',
    duration: '2017 – 2020',
    result: 'Percentage: 73%'
  },
  {
    degree: 'Matriculation (Science)',
    institution: 'Federal Board of Intermediate & Secondary Education, Islamabad',
    duration: '2016 – 2017',
    result: 'Percentage: 63%'
  }
];

export const services = [
  {
    title: 'Frontend Web Development',
    description: 'Modern, responsive interfaces built with clean structure and polished visual detail.'
  },
  {
    title: 'React Web Applications',
    description: 'Reusable React components and interactive application experiences that stay maintainable.'
  },
  {
    title: 'UI/UX Design',
    description: 'User-centered wireframes, mockups and prototypes designed around real user journeys.'
  },
  {
    title: 'Figma to Framer Development',
    description: 'Figma designs transformed into responsive Framer websites with smooth interactions.'
  },
  {
    title: 'Responsive Website Development',
    description: 'Layouts that adapt cleanly across desktop, tablet and mobile screens.'
  },
  {
    title: 'Full Stack Web Development',
    description: 'Connected frontend, backend APIs and database-driven features in one product.'
  }
];

export const fallbackContent = {
  profile,
  skillGroups,
  projects,
  experience,
  education,
  services,
  blogPosts: []
};
