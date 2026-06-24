export const profile = {
  name: 'Chandra Mouli Srikar Morapakala',
  firstName: 'Chandra Mouli',
  title: 'AI & Machine Learning Student | Full Stack Developer | Java Developer | Problem Solver',
  tagline:
    'Building intelligent applications that solve real-world problems through AI, Machine Learning, and Full Stack Development.',
  intro:
    'I am a B.Tech student specializing in Artificial Intelligence & Machine Learning at SRKR Engineering College with a CGPA of 9.43. I enjoy building scalable web applications, machine learning solutions, and solving algorithmic problems. I actively contribute to technical communities through leadership, web development, and continuous learning.',
  cgpa: '9.43',
  phone: '+91-9121559864',
  github: 'https://github.com/CMSrikar',
  githubUser: 'CMSrikar',
  linkedin:
    'https://www.linkedin.com/in/chandra-mouli-srikar-morapakala-2ba6832b9/',
  email: 'srikarmorapakala20605@gmail.com',
  leetcode: 'https://leetcode.com/CMSrikar',
  hackerrank: 'https://www.hackerrank.com/CMSrikar',
  resume: '/ChandraMouliSrikar_Resume.pdf',
  location: 'Andhra Pradesh, India',
  college: 'SRKR Engineering College',
  degree: 'Bachelor of Technology',
  branch: 'Artificial Intelligence & Machine Learning',
  graduationYear: 'Expected May 2027',
};

export const education = [
  {
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institution: 'SRKR Engineering College, Bhimavaram, Andhra Pradesh',
    score: 'CGPA: 9.43',
    year: 'Expected May 2027',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Vidya Vikas Junior College, Jangareddygudem, Andhra Pradesh',
    score: '96.3%',
    year: '2023',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Vidya Vikas E.M. School, Jangareddygudem, Andhra Pradesh',
    score: '96.8%',
    year: '2021',
  },
];

export const aboutPoints = [
  {
    icon: 'Brain',
    title: 'AI & ML Undergraduate',
    desc: 'Pursuing B.Tech in Artificial Intelligence & Machine Learning with a strong academic record of 9.43 CGPA.',
  },
  {
    icon: 'Code2',
    title: 'Full Stack Developer',
    desc: 'Passionate about building end-to-end web applications with the MERN stack and clean architecture.',
  },
  {
    icon: 'Layers',
    title: 'Software Engineering',
    desc: 'Strong interest in designing scalable, maintainable, and well-tested software systems.',
  },
  {
    icon: 'Binary',
    title: 'DSA Enthusiast',
    desc: 'Currently learning Data Structures and Algorithms in Java to sharpen problem-solving skills.',
  },
  {
    icon: 'Sparkles',
    title: 'Always Learning',
    desc: 'Eager to learn new technologies and build impactful applications that make a difference.',
  },
];

export const skills = [
  {
    category: 'Programming',
    icon: 'Terminal',
    items: ['Java', 'Python', 'C', 'JavaScript'],
  },
  {
    category: 'Web Technologies',
    icon: 'Layout',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Frameworks & Stacks',
    icon: 'Server',
    items: ['MERN Stack', 'Node.js', 'Express.js', 'React'],
  },
  {
    category: 'Databases',
    icon: 'Database',
    items: ['MongoDB', 'MySQL'],
  },
  {
    category: 'Backend Concepts',
    icon: 'BrainCircuit',
    items: ['REST APIs', 'Authentication'],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code', 'Postman'],
  },
];

export const experiences = [
  {
    role: 'Web Developer',
    org: 'ICAAAI-2025 — International Conference on Algorithms in Advanced Artificial Intelligence',
    dept: 'Department of Computer Science & Engineering, SRKR Engineering College',
    link: 'https://srkrec.edu.in/ICAAAI-2025/',
    period: '2025',
    type: 'Real-world Development',
    icon: 'Globe',
    points: [
      'Designed and implemented a responsive single-page conference website enabling 100+ attendees to access schedules and resources efficiently.',
      'Improved navigation flow and interface consistency, resulting in a 40% increase in user engagement.',
    ],
  },
  {
    role: 'Joint Secretary — Data & Documentation Domain',
    org: 'Language Nest, SRKR Engineering College',
    dept: 'Student Technical Club',
    period: '2024 — 2025',
    type: 'Leadership Experience',
    icon: 'Users',
    points: [
      'Led documentation for 10+ events involving 160+ participants.',
      'Coordinated with multiple organizing teams to ensure smooth execution of activities.',
      'Maintained event reports and records for future reference and continuity.',
      'Strengthened leadership, teamwork, and communication skills through active involvement.',
    ],
  },
];

export const projects = [
  {
    name: 'MediSense',
    tagline: 'Full-Stack Healthcare Platform',
    category: 'Full Stack',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    description:
      'A full-stack healthcare application that enabled 300+ users to access home remedies, book doctor appointments, and schedule lab tests. Integrated secure authentication and data management workflows.',
    features: [
      'Doctor Appointment Booking',
      'Lab Test Scheduling',
      'Home Remedies Directory',
      'Secure Authentication',
      '35% increase in user engagement',
      'Modern Dashboard',
    ],
    icon: 'Stethoscope',
    gradient: 'from-sky-500 to-cyan-400',
    link: 'https://github.com/CMSrikar',
  },
  {
    name: 'Campus Kart',
    tagline: 'Campus Digital Marketplace',
    category: 'Full Stack',
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    description:
      'A campus-focused digital marketplace used by 150+ students for buying and selling academic resources. Streamlined listing and transaction workflows, reducing listing-to-purchase time by 30%.',
    features: [
      'Buy & Sell Academic Resources',
      '150+ Active Users',
      'Streamlined Listings',
      '30% Faster Transactions',
      'Authentication',
      'Resource Management',
    ],
    icon: 'ShoppingCart',
    gradient: 'from-emerald-500 to-teal-400',
    link: 'https://github.com/CMSrikar',
  },
  {
    name: 'Recipe Recommendation System',
    tagline: 'Machine Learning Project',
    category: 'Machine Learning',
    stack: ['Python', 'Machine Learning', 'Logistic Regression'],
    description:
      'A machine learning–based recommendation system suggesting recipes from available ingredients, helping users minimize food waste. Evaluated multiple classification models — Logistic Regression achieved the highest F1-score.',
    features: [
      'Ingredient-Based Recommendations',
      'Food Waste Reduction',
      'Multi-Model Evaluation',
      'Logistic Regression (Best F1)',
      'Python ML Pipeline',
    ],
    icon: 'ChefHat',
    gradient: 'from-amber-500 to-orange-400',
    link: 'https://github.com/CMSrikar',
  },
  {
    name: 'Health Parishkar',
    tagline: 'Personal Health Record Management',
    category: 'Full Stack',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    description:
      'A personal health record management system that lets users store vaccination records, prescriptions, and export their data as PDF.',
    features: [
      'Personal Health Records',
      'Vaccination Records',
      'Prescription Storage',
      'Authentication',
      'PDF Export',
    ],
    icon: 'HeartPulse',
    gradient: 'from-fuchsia-500 to-pink-400',
    link: 'https://github.com/CMSrikar',
  },
];

export const certifications = [
  {
    title: 'Google Cloud Data Analytics',
    issuer: 'Google Cloud',
    year: '2025',
    icon: 'Cloud',
  },
  {
    title: 'Data Structures and Algorithms using Java',
    issuer: 'Udemy',
    year: 'In Progress',
    icon: 'BookOpen',
  },
  {
    title: 'Python Programming',
    issuer: 'Cisco NetAcad',
    year: '2024',
    icon: 'Award',
  },
  {
    title: 'C Programming',
    issuer: 'Cisco NetAcad',
    year: '2023',
    icon: 'Award',
  },
];

export const achievements = [
  {
    title: '2nd Prize — MLXplore',
    desc: 'Secured 2nd Prize in MLXplore, a machine learning competition conducted by ACE Club.',
    icon: 'Trophy',
    year: '2025',
  },
  {
    title: 'PRAJWALAN 2K25 Hackathon',
    desc: 'Participated in PRAJWALAN 2K25 hackathon, building innovative solutions under time pressure.',
    icon: 'Rocket',
    year: '2025',
  },
  {
    title: 'HackOverflow 2K25',
    desc: 'Participated in HackOverflow 2K25, collaborating with peers on engineering challenges.',
    icon: 'Rocket',
    year: '2025',
  },
  {
    title: 'HACKSPRINT 2K25',
    desc: 'Participated in HACKSPRINT 2K25, another competitive hackathon showcasing full-stack skills.',
    icon: 'Rocket',
    year: '2025',
  },
  {
    title: 'Google Cloud Data Analytics',
    desc: 'Completed the Google Cloud Data Analytics certification, covering data pipelines, BigQuery, and cloud-based analytics.',
    icon: 'Cloud',
    year: '2025',
  },
  {
    title: 'Python Programming — Cisco NetAcad',
    desc: 'Completed Python Programming certification from Cisco Networking Academy.',
    icon: 'BadgeCheck',
    year: '2024',
  },
  {
    title: 'C Programming — Cisco NetAcad',
    desc: 'Completed C Programming certification from Cisco Networking Academy.',
    icon: 'BadgeCheck',
    year: '2023',
  },
  {
    title: 'Academic CGPA: 9.43',
    desc: 'Maintaining a strong academic record of 9.43 CGPA in B.Tech AIML at SRKR Engineering College.',
    icon: 'GraduationCap',
    year: 'Ongoing',
  },
];

export const codingProfiles = [
  {
    name: 'GitHub',
    handle: '@CMSrikar',
    link: 'https://github.com/CMSrikar',
    icon: 'Github',
    color: 'from-slate-700 to-slate-900',
  },
  {
    name: 'LinkedIn',
    handle: 'Chandra Mouli Srikar',
    link: 'https://www.linkedin.com/in/chandra-mouli-srikar-morapakala-2ba6832b9/',
    icon: 'Linkedin',
    color: 'from-blue-600 to-blue-800',
  },
  {
    name: 'LeetCode',
    handle: '@CMSrikar',
    link: 'https://leetcode.com/CMSrikar',
    icon: 'Code2',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'HackerRank',
    handle: '@CMSrikar',
    link: 'https://www.hackerrank.com/CMSrikar',
    icon: 'Braces',
    color: 'from-green-600 to-emerald-700',
  },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
