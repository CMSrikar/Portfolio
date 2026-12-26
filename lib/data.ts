export const profile = {
  name: 'Chandra Mouli Srikar Morapakala',
  firstName: 'Chandra Mouli',
  title: 'AI & Machine Learning Student | Full Stack Developer | Java Developer | Problem Solver',
  tagline:
    'B.Tech undergraduate building practical solutions across machine learning and full-stack development.',
  intro:
    'B.Tech undergraduate in Artificial Intelligence and Machine Learning with strong foundations in Java, Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, and Machine Learning. Experienced in building academic projects that demonstrate problem-solving and analytical skills, with a motivation to learn, adapt, and contribute in collaborative environments.',
  cgpa: '9.43',
  phone: '+91-9121559864',
  github: 'https://github.com/CMSrikar',
  githubUser: 'CMSrikar',
  linkedin:
    'https://www.linkedin.com/in/chandra-mouli-srikar-morapakala-2ba6832b9/',
  email: 'srikarmorapakala20605@gmail.com',
  leetcode: 'https://leetcode.com/CMSrikar',
  hackerrank: 'https://www.hackerrank.com/CMSrikar',
  resume: '/Srikar_Resume__1_.pdf',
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
    institution: 'Vidya Vikas Junior College, Andhra Pradesh',
    score: '96.3%',
    year: '2023',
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
    category: 'Languages',
    icon: 'Terminal',
    items: ['Java', 'SQL', 'Python'],
  },
  {
    category: 'Web Technologies',
    icon: 'Layout',
    items: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
  },
  {
    category: 'Core Subjects',
    icon: 'BrainCircuit',
    items: ['Data Structures and Algorithms', 'Object-Oriented Programming', 'DBMS'],
  },
  {
    category: 'Tools',
    icon: 'Wrench',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const experiences = [
  {
    role: 'Web Developer',
    org: 'ICAAAI-2025, SRKR Engineering College',
    dept: 'International Conference on Algorithms in Advanced Artificial Intelligence',
    link: 'https://srkrec.edu.in/ICAAAI-2025/',
    period: '2025',
    type: 'Web Development',
    icon: 'Globe',
    points: [
      'Developed a responsive conference website enabling 100+ attendees to access schedules and event resources.',
      'Improved navigation and user experience through a clean, responsive interface.',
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
    name: 'Diabetic Retinopathy Detection',
    tagline: 'Deep Learning Medical Image Classifier',
    category: 'Machine Learning',
    stack: ['Python', 'TensorFlow', 'Keras', 'ResNet50'],
    description:
      'A deep learning model that classifies retinal fundus images into five stages of diabetic retinopathy through image preprocessing, normalization, exploratory analysis, and data augmentation.',
    features: [
      'Five-Stage Retinopathy Classification',
      'ResNet50 Fine-Tuning',
      'Image Preprocessing & Normalization',
      'Exploratory Data Analysis',
      'Data Augmentation',
      'Accuracy, Precision, Recall & F1-Score',
      'Confusion Matrix Evaluation',
    ],
    icon: 'Eye',
    gradient: 'from-rose-500 to-orange-400',
    link: 'https://github.com/CMSrikar/Diabetic-Retinopathy-Detection',
    featured: true,
  },
  {
    name: 'MediSense',
    tagline: 'Full-Stack Healthcare Platform',
    category: 'Full Stack',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    description:
      'A full-stack healthcare web application featuring secure authentication, doctor appointment booking, laboratory scheduling, and home remedy recommendations.',
    features: [
      'Secure Authentication',
      'Doctor Appointment Booking',
      'Laboratory Scheduling',
      'Home Remedy Recommendations',
      'RESTful APIs',
      'MongoDB Data Storage',
    ],
    icon: 'Stethoscope',
    gradient: 'from-sky-500 to-cyan-400',
    link: 'https://github.com/CMSrikar/MediSense',
    featured: false,
  },
  {
    name: 'Recipe Recommendation System',
    tagline: 'Content-Based Machine Learning System',
    category: 'Machine Learning',
    stack: ['Python', 'Flask', 'TF-IDF', 'Scikit-learn'],
    description:
      'A content-based recipe recommendation system that recommends recipes from user-provided ingredients, with comparative evaluation of classification models using precision, recall, F1-score, and MRR.',
    features: [
      'Ingredient-Based Recommendations',
      'TF-IDF Vectorization',
      'Cosine Similarity',
      'Flask Application',
      'Logistic Regression Evaluation',
      'Linear SVC Evaluation',
      'Multinomial Naive Bayes Evaluation',
    ],
    icon: 'ChefHat',
    gradient: 'from-amber-500 to-orange-400',
    link: 'https://github.com/CMSrikar/Recipe-Recommendation',
    featured: false,
  },
  {
    name: 'Health Parishkar',
    tagline: 'Personal Health Record Management',
    category: 'Full Stack',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MongoDB'],
    description:
      'A personal health record management system for storing vaccination records and prescriptions, with PDF export for easy access to personal health information.',
    features: [
      'Personal Health Records',
      'Vaccination Records',
      'Prescription Storage',
      'Authentication',
      'PDF Export',
    ],
    icon: 'HeartPulse',
    gradient: 'from-emerald-500 to-teal-400',
    link: 'https://github.com/CMSrikar',
    featured: false,
  },
];

export const certifications = [
  {
    title: 'Java Basic Certification',
    issuer: 'HackerRank',
    year: '2025',
    icon: 'Award',
  },
  {
    title: 'Python Programming Essentials 1',
    issuer: 'Cisco Networking Academy',
    year: '2025',
    icon: 'Award',
  },
];

export const achievements = [
  {
    title: '2nd Prize — MLXplore Machine Learning Competition',
    desc: 'Secured second prize in the MLXplore machine learning competition.',
    icon: 'Trophy',
    year: '2025',
  },
  {
    title: 'Joint Secretary — Data and Documentation',
    desc: 'Served as Joint Secretary for the Data and Documentation domain of Language Nest Club.',
    icon: 'Users',
    year: '2025',
  },
  {
    title: 'PRAJWALAN 2K25',
    desc: 'Participated in the PRAJWALAN 2K25 hackathon.',
    icon: 'Rocket',
    year: '2025',
  },
  {
    title: 'HackOverflow 2K25 & HACKSPRINT 2K25',
    desc: 'Participated in HackOverflow 2K25 and HACKSPRINT 2K25.',
    icon: 'Rocket',
    year: '2025',
  },
  {
    title: 'Prajwalan 2K26 Mentor',
    desc: 'Guided more than three teams during Prajwalan 2K26 at SRKR Engineering College.',
    icon: 'Users',
    year: '2026',
  },
  {
    title: 'Java Basic Certification — HackerRank',
    desc: 'Completed the Java Basic Certification from HackerRank.',
    icon: 'BadgeCheck',
    year: '2025',
  },
  {
    title: 'Python Programming Essentials 1 — Cisco',
    desc: 'Completed Python Programming Essentials 1 from Cisco Networking Academy.',
    icon: 'BadgeCheck',
    year: '2025',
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
    handle: '@ChandraMouliSrikar_Morapakala',
    link: 'https://leetcode.com/u/ChandraMouliSrikar_Morapakala/',
    icon: 'Code2',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'HackerRank',
    handle: '@m_c_m_srikar',
    link: 'https://www.hackerrank.com/profile/m_c_m_srikar',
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
