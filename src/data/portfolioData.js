/* ==========================================================================
   Centralized Portfolio Data — Single Source of Truth
   Edit placeholders marked with TODO to personalize without touching UI code.
   ========================================================================== */

export const PERSONAL_INFO = {
  name: 'Jai Ganesh J',
  initials: 'JG',
  title: 'Computer Science Engineer | Full-Stack Developer | AI & Machine Learning Enthusiast',
  headlineLead: 'Full-Stack Developer &',
  headlineAccent: 'AI/ML Enthusiast',
  statusBadge: 'B.E. CSE Student',
  heroSummary:
    'Computer Science and Engineering student building interactive web applications with React.js, Node.js, and modern databases — currently expanding into Artificial Intelligence and Machine Learning through hands-on internship work.',
  aboutParagraphs: [
    'I am a Computer Science and Engineering student passionate about developing web applications and exploring emerging technologies.',
    'I have practical learning and development experience in Full-Stack Development using React.js, Node.js, Express.js, JavaScript, and database technologies.',
    'Currently, I am pursuing my second internship in Artificial Intelligence and Machine Learning at Techno Versatile, where I am developing practical knowledge of Python programming, data analysis, exploratory data analysis, and machine learning model development.',
    'I enjoy solving real-world problems through programming, developing interactive web applications, and exploring intelligent solutions using machine learning.',
  ],
  locationPlaceholder: '[Add City, State — e.g., Chennai, Tamil Nadu]',
  // TODO: Place your PDF in public/resume/Jai_Ganesh_J_Resume.pdf and set resumeAvailable to true.
  resumeAvailable: false,
  resumeUrl: '/resume/Jai_Ganesh_J_Resume.pdf',
  resumeFileName: 'Jai_Ganesh_J_Resume.pdf',
};

export const CONTACT_INFO = {
  // TODO: Replace null with your real values to enable clickable links automatically.
  email: 'jaiganeshjayamani@gmail.com',
  emailPlaceholder: '[Add Your Email Address]',
  linkedinUrl: 'https://www.linkedin.com/in/jai-ganesh-j-579456315',
  linkedinPlaceholder: '[Add LinkedIn Profile URL]',
  githubUrl: 'https://github.com/Jaiganesh19',
  githubPlaceholder: '[Add GitHub Profile URL]',
  // TODO: Connect Formspree or Web3Forms by pasting your endpoint URL below.
  // Example: 'https://formspree.io/f/yourFormId'
  formEndpoint: null,
};

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'tools', label: 'Tools' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const FOCUS_PILLARS = [
  {
    id: 'fullstack',
    icon: 'Layers',
    title: 'Full-Stack Development',
    description:
      'Hands-on learning in React.js interfaces, Node.js and Express.js servers, REST API fundamentals, and SQL / NoSQL databases.',
  },
  {
    id: 'aiml',
    icon: 'BrainCircuit',
    title: 'AI & Machine Learning',
    description:
      'Actively developing Python data analysis, Exploratory Data Analysis (EDA), and supervised regression skills at Techno Versatile.',
  },
  {
    id: 'growth',
    icon: 'TrendingUp',
    title: 'Continuous Learning',
    description:
      'Approaching software engineering with curiosity, clean component structure, and steady progression from fundamentals to real problems.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    icon: 'Code2',
    levelNote: 'Core Foundations',
    summary: 'Languages used across coursework, web applications, databases, and ML learning.',
    skills: [
      { name: 'Python', note: 'Data analysis & ML' },
      { name: 'Java', note: 'Programming fundamentals' },
      { name: 'JavaScript', note: 'Web & backend logic' },
      { name: 'SQL', note: 'Queries & data handling' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    icon: 'Layout',
    levelNote: 'Practical Experience',
    summary: 'Building clean, responsive, component-driven user interfaces for the web.',
    skills: [
      { name: 'HTML5', note: 'Semantic structure' },
      { name: 'CSS3', note: 'Layouts & styling' },
      { name: 'JavaScript ES6+', note: 'Modern syntax' },
      { name: 'React.js', note: 'UI library' },
      { name: 'React Hooks', note: 'State & effects' },
      { name: 'Responsive Web Design', note: 'Multi-device UI' },
      { name: 'Component-Based Development', note: 'Reusable modules' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    icon: 'Server',
    levelNote: 'Foundational & Practical',
    summary: 'Server-side JavaScript fundamentals, API integration, and structured data exchange.',
    skills: [
      { name: 'Node.js', note: 'Server runtime' },
      { name: 'Express.js', note: 'Web framework' },
      { name: 'REST API Fundamentals', note: 'Routes & methods' },
      { name: 'Basic API Integration', note: 'Client–server flow' },
      { name: 'JSON Data Handling', note: 'Structured payloads' },
      { name: 'Basic API Key Authentication', note: 'With guidance' },
    ],
  },
  {
    id: 'databases',
    label: 'Database Technologies',
    shortLabel: 'Databases',
    icon: 'Database',
    levelNote: 'Practical Foundations',
    summary: 'Working with relational and document databases for application storage.',
    skills: [
      { name: 'MySQL', note: 'Relational DB' },
      { name: 'MongoDB', note: 'Document DB' },
      { name: 'Database Design', note: 'Schema basics' },
      { name: 'CRUD Operations', note: 'Create, read, update, delete' },
      { name: 'SQL Queries', note: 'Filtering & querying' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    icon: 'Sparkles',
    levelNote: 'Currently Developing',
    summary: 'Growing through active internship projects in data exploration and supervised learning.',
    skills: [
      { name: 'Python for Machine Learning', note: 'Core workflow' },
      { name: 'Supervised Learning', note: 'Labeled datasets' },
      { name: 'Simple Linear Regression', note: 'Predictive modeling' },
      { name: 'Exploratory Data Analysis (EDA)', note: 'Pattern discovery' },
      { name: 'Data Preprocessing', note: 'Cleaning & prep' },
      { name: 'Train / Test Data Splitting', note: 'Evaluation setup' },
      { name: 'Model Prediction', note: 'Single-input inference' },
      { name: 'NumPy', note: 'Numerical arrays' },
      { name: 'Pandas', note: 'DataFrames' },
      { name: 'Matplotlib', note: 'Data plotting' },
      { name: 'Seaborn', note: 'Statistical charts' },
      { name: 'Scikit-learn', note: 'ML toolkit' },
    ],
  },
];

export const TOOL_GROUPS = [
  {
    category: 'Code Editors & IDEs',
    items: [
      {
        name: 'Visual Studio Code',
        role: 'Primary editor for React.js, Node.js, HTML/CSS & Python',
        icon: 'FileCode2',
      },
      {
        name: 'Eclipse IDE',
        role: 'Java programming & academic coursework environment',
        icon: 'Blocks',
      },
    ],
  },
  {
    category: 'Data & ML Environment',
    items: [
      {
        name: 'Jupyter Notebook',
        role: 'Interactive notebooks for EDA, visualization & ML models',
        icon: 'BookOpen',
      },
    ],
  },
  {
    category: 'Databases & Mock APIs',
    items: [
      {
        name: 'MySQL Workbench',
        role: 'Visual SQL querying, schema design & database inspection',
        icon: 'TableProperties',
      },
      {
        name: 'MySQL Server',
        role: 'Local relational database server for SQL practice',
        icon: 'HardDrive',
      },
      {
        name: 'MongoDB',
        role: 'Document database used alongside Node.js practice projects',
        icon: 'Layers',
      },
      {
        name: 'JSON Server',
        role: 'Local mock REST API for React.js frontend data handling',
        icon: 'Braces',
      },
    ],
  },
  // Note: Git and GitHub can be added here once practical usage is confirmed.
];

export const INTERNSHIPS = [
  {
    id: 'ai-ml-techno-versatile',
    order: 'Internship 02',
    role: 'Artificial Intelligence & Machine Learning Intern',
    company: 'Techno Versatile',
    companyIsPlaceholder: false,
    program: 'AI & ML Internship Program',
    status: 'Currently Pursuing',
    statusType: 'active',
    dateLabel: '[Add Start Date] – Present',
    dateIsPlaceholder: true,
    summary:
      'Developing practical knowledge of Python programming, data analysis, exploratory data analysis, data visualization, and foundational machine learning model development.',
    highlights: [
      'Python Programming for data workflows',
      'Data Analysis & dataset inspection',
      'Exploratory Data Analysis (EDA)',
      'Data Visualization using Matplotlib and Seaborn',
      'Supervised Machine Learning fundamentals',
      'Simple Linear Regression & predictive model development',
    ],
    projects: [
      'House Price Prediction Using Machine Learning',
      'Student Performance Dataset – Exploratory Data Analysis',
    ],
  },
  {
    id: 'fullstack-first',
    order: 'Internship 01',
    role: 'Full-Stack Development Intern',
    company: '8Queens Software Technologies Private Limited',
    companyIsPlaceholder: false,
    program: 'Full-Stack Development Internship',
    status: 'Completed',
    statusType: 'neutral',
    dateLabel: '[Add Internship Duration / Dates]',
    dateIsPlaceholder: true,
    summary:
      'Gained practical exposure to web interface development, dashboard construction, server-side JavaScript fundamentals, and connecting frontend components with backend logic.',
    highlights: [
      'Worked on dashboard development',
      'Developed web application interfaces using React.js',
      'Practiced backend development using Node.js',
      'Worked with JavaScript and core web technologies',
      'Practiced frontend and backend integration',
    ],
    projects: [
      'Dashboard Development',
      'React.js Web Application',
      'Node.js Backend Projects',
    ],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI & ML',
  'Data Analysis',
  'Full-Stack',
  'Frontend',
  'Backend',
];

export const PROJECTS = [
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction Using Machine Learning',
    category: 'AI & ML',
    displayCategory: 'Artificial Intelligence & Machine Learning',
    visualType: 'regression',
    context: 'Techno Versatile · AI & ML Internship',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    shortDescription:
      'A foundational supervised machine learning model built to predict house prices using Simple Linear Regression.',
    fullDescription:
      'Developed during the AI & ML Internship Program at Techno Versatile as a hands-on introduction to supervised learning workflows — covering data loading, visual exploration, train/test splitting, linear regression fitting, and single-value prediction.',
    keyPointsHeading: 'Key Features',
    keyPoints: [
      'Dataset loading and initial exploration',
      'Exploratory Data Analysis (EDA) with visual charts',
      'Basic data preprocessing and inspection',
      'Training and testing dataset splitting',
      'Simple Linear Regression model training',
      'House price prediction using a single input value',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'student-performance-eda',
    title: 'Student Performance Dataset – EDA',
    category: 'Data Analysis',
    displayCategory: 'Data Analysis',
    visualType: 'eda',
    context: 'Techno Versatile · AI & ML Internship',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
    shortDescription:
      'Exploratory Data Analysis on a student performance dataset to inspect distributions, spot patterns, and visualize variable relationships.',
    fullDescription:
      'Conducted structured Exploratory Data Analysis inside Jupyter Notebook to clean and examine student records, verify missing values, compute statistical summaries, and present correlation insights through clear visualizations.',
    keyPointsHeading: 'Key Activities',
    keyPoints: [
      'Dataset exploration and column inspection',
      'Data cleaning and data quality checks',
      'Missing value analysis',
      'Statistical summaries and distributions',
      'Data visualization with Matplotlib and Seaborn',
      'Correlation and relationship analysis',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'dashboard-development',
    title: 'Dashboard Development',
    category: 'Full-Stack',
    displayCategory: 'Full-Stack / Web Development',
    visualType: 'dashboard',
    context: 'Full-Stack Development Internship',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    shortDescription:
      'A structured dashboard interface built with modular React components and organized information presentation.',
    fullDescription:
      'Created as part of practical Full-Stack internship work, focusing on clean UI layout, reusable component structure, clear data presentation, and responsive screen adaptation across devices.',
    keyPointsHeading: 'Highlights',
    keyPoints: [
      'Dashboard UI layout and visual structure',
      'Component-based design in React.js',
      'Structured information and data presentation',
      'Responsive interface development',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'react-web-applications',
    title: 'React.js Web Applications',
    category: 'Frontend',
    displayCategory: 'Frontend Development',
    visualType: 'react',
    context: 'Practical Web Development',
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'JSON Server'],
    shortDescription:
      'Interactive web application interfaces built with React.js to practice dynamic data handling, Hooks, and mock REST API integration.',
    fullDescription:
      'A collection of frontend practice interfaces focused on building interactive views using reusable React components, React Hooks for state management, and JSON Server for local mock API communication.',
    keyPointsHeading: 'What Was Practiced',
    keyPoints: [
      'Component-based UI architecture',
      'React Hooks for state and side effects',
      'Dynamic data rendering and handling',
      'Mock REST API integration using JSON Server',
      'Responsive styling with HTML5 and CSS3',
    ],
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'nodejs-backend-projects',
    title: 'Node.js Backend Projects',
    category: 'Backend',
    displayCategory: 'Backend Development',
    visualType: 'backend',
    context: 'Practical Backend Learning',
    technologies: ['Node.js', 'Express.js', 'JavaScript', 'MongoDB', 'REST API Concepts'],
    shortDescription:
      'Server-side practice projects exploring Node.js, Express.js routing, MongoDB connectivity, and REST API fundamentals.',
    fullDescription:
      'Hands-on backend development exercises designed to strengthen server-side JavaScript fundamentals, understand request/response handling with Express.js, connect to MongoDB, and apply REST API concepts.',
    keyPointsHeading: 'Areas Practiced',
    keyPoints: [
      'Server-side programming with Node.js',
      'Express.js routing and middleware fundamentals',
      'REST API concepts and JSON data exchange',
      'Basic MongoDB database connectivity',
    ],
    githubUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering (B.E.)',
  major: 'Computer Science and Engineering',
  university: 'Anna University',
  regulation: 'Regulation 2021',
  collegeName: 'Karpaga Vinayaga College of Engineering and Technology',
  collegeIsPlaceholder: false,
  currentYear: '3rd Year',
  cgpa: '7.9',
  arrears: 'No History of Arrears',
  graduationYear: '2028',
  graduationYearIsPlaceholder: false,
  relevantAreas: [
    'Web Technologies & Frontend Development',
    'Database Management Systems (SQL & NoSQL)',
    'Programming in Python, Java & JavaScript',
    'Data Analysis & Machine Learning Foundations',
  ],
};
