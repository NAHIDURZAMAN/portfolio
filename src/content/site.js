// Public professional content: the single source of truth for the site, the CV
// and the database seed. Never put employer system names, addresses, phone
// numbers or other private details in this file.

export const profile = {
  name: 'Nahidur Zaman',
  alias: 'Tushar',
  tagline: 'Software Engineer',
  headline: 'I build and ship software end to end, from database schema to production server.',
  bio: 'Software Engineer at Border Guard Bangladesh Headquarters, with a B.Sc. in Computer Science and Engineering from MIST. I design databases and backend services, build web, desktop and mobile applications, test every release, and deploy to Linux servers.',
  about: [
    'My daily work is on software that people depend on: enterprise applications, the modernisation of legacy systems, software quality assurance, and the servers and pipelines behind them.',
    'My undergraduate thesis was on classifying complaints written in Bangla, English and Banglish. It left me with a lasting interest in AI and well-structured data as tools for better services.',
  ],
  location: 'Dhaka, Bangladesh',
  email: 'nahidurzaman1903@gmail.com',
  github: 'NAHIDURZAMAN',
  linkedin: 'NahidurZamanTushar',
  profile_image_url: '/profile.webp',
  cv_url: '/cv/Nahidur-Zaman-CV.pdf',
  current: { role: 'Software Engineer', company: 'Border Guard Bangladesh', since: 'Sep 2026' },
}

export const expertise = [
  { title: 'Full-stack development', text: 'Interfaces in React, Angular and Next.js; services in Spring Boot, Node.js and FastAPI.' },
  { title: 'Enterprise software', text: 'Building and maintaining applications used in day-to-day operations, including healthcare software.' },
  { title: 'API and architecture design', text: 'REST APIs, layered services and server-side rules that keep data consistent.' },
  { title: 'Database engineering', text: 'Data modelling and queries on PostgreSQL, with Oracle, MongoDB and Redis experience.' },
  { title: 'System modernisation', text: 'Rebuilding legacy applications on current, supportable stacks.' },
  { title: 'DevOps and Linux', text: 'Ubuntu servers, Docker, Nginx and CI/CD with GitHub Actions, Jenkins and GitLab CI.' },
  { title: 'Cross-platform apps', text: 'Web, desktop and Android clients for the same product.' },
  { title: 'Quality assurance', text: 'Test planning and cases, regression and user acceptance testing, release checks.' },
]

export const skills = [
  { category: 'Languages', items: 'Java, Python, JavaScript, TypeScript, C/C++, Dart, SQL' },
  { category: 'Backend', items: 'Spring Boot, Spring Cloud Gateway, Node.js, Express, FastAPI, Prisma, REST APIs' },
  { category: 'Frontend and mobile', items: 'React, Angular, Next.js, Vite, Tailwind CSS, HTML, CSS, Flutter' },
  { category: 'Databases', items: 'PostgreSQL, Oracle DB, MongoDB, Redis, Supabase' },
  { category: 'DevOps and infrastructure', items: 'Docker, Kubernetes, Jenkins, ArgoCD, GitHub Actions, GitLab CI, Nginx, Linux, Firebase, Vercel' },
  { category: 'AI and data', items: 'Machine learning, NLP (Bangla, English, Banglish), computer vision, data analysis, data modelling' },
  { category: 'Testing', items: 'Test planning, test case design, functional testing, regression testing, UAT, bug tracking' },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Border Guard Bangladesh (BGB), Headquarters',
    period: 'Sep 2026 – Present',
    points: [
      'Design and develop software end to end: database design, backend services, and web, desktop and mobile applications.',
      'Develop and maintain enterprise applications, including healthcare software.',
      'Rebuild legacy software as modern applications.',
      'Own software quality assurance for the team: test plans, functional, regression and user acceptance testing, bug tracking and release checks.',
      'Work on AI integration and computer vision.',
      'Set up and maintain Ubuntu servers and deploy with Docker, Nginx and GitHub Actions.',
    ],
  },
  {
    role: 'Support Engineer',
    company: 'ACI Logistics Limited',
    period: 'Aug 2026 – Sep 2026',
    points: [],
  },
  {
    role: 'Head of IT Department',
    company: 'Youth School for Social Entrepreneurs (YSSE)',
    period: 'Nov 2024 – Present',
    points: [
      'Build and maintain the organisation website and lead its web projects, including an alumni portal and an idea-sharing board.',
      'Built internal tools for applications, membership verification and certificate eligibility.',
      'Automated routine reporting with Google Apps Script and Google Sheets.',
      'Manage hosting, custom domains and deployments.',
      'Earlier roles here: Intern (Nov 2024), Management Trainee (Mar 2025), Junior Associate (Aug 2025), Assistant Head (Dec 2025) and Head of Admin and HR (May – Sep 2026).',
    ],
  },
  {
    role: 'Industrial Trainee, DevOps Engineer',
    company: 'Business Automation Ltd.',
    period: 'Nov 2025 – Dec 2025',
    points: [
      'Containerised applications with Docker and deployed them to Kubernetes.',
      'Built CI/CD pipelines in Jenkins, GitHub Actions and GitLab CI.',
      'Set up GitOps deployments with ArgoCD.',
      'Monitored Linux servers and diagnosed problems from logs and running services.',
    ],
  },
]

export const education = [
  { degree: 'B.Sc. in Computer Science and Engineering', institution: 'Military Institute of Science and Technology (MIST), under Bangladesh University of Professionals', period: '2022 – 2026', note: 'CGPA 3.27 / 4.00. Semester GPA rose from 3.14 in the first semester to 3.76 in the final one.' },
  { degree: 'Higher Secondary Certificate, Science', institution: 'Adamjee Cantonment College, Dhaka', period: '2020', note: 'GPA 5.00 / 5.00' },
  { degree: 'Secondary School Certificate, Science', institution: 'Cantonment Public School & College, Parbatipur', period: '2018', note: 'GPA 5.00 / 5.00' },
]

export const certifications = [
  { title: 'CS302: Software Engineering', issuer: 'Saylor Academy', date: 'Dec 2024', description: 'Online course' },
  { title: 'Introduction to CIP (Cybersecurity)', issuer: 'OPSWAT Academy', date: 'Dec 2024', description: 'Online course, expired Nov 2025' },
  { title: 'Hands-on Ethical Hacking and Security Analysis', issuer: 'MIST Cyber Security Club and Cyber Bangla', date: 'Apr 2023', description: 'Course' },
  { title: 'AI for Beginners', issuer: 'HP LIFE', date: '', description: 'Online course' },
  { title: 'Agile Project Management', issuer: 'HP LIFE', date: '', description: 'Online course' },
  { title: 'Technology in Leadership and Volunteerism', issuer: 'LEAD Academy', date: '', description: 'Course' },
]

export const achievements = [
  { title: '5th place worldwide, Anatolian Rover Challenge (ARC’23)', issuer: 'UKET Space Exploration Society, Türkiye', date: 'Jul 2023' },
  { title: 'Champion, Poster Presentation, Civil Fest 2025', issuer: 'North South University', date: 'Feb 2025' },
  { title: 'Second place, Graphics Design Competition', issuer: 'BUTEX Youth Development Club', date: 'May 2025' },
  { title: 'Thesis presentation, Responsible AI Summit', issuer: 'Responsible AI Summit', date: 'Jan 2026' },
  { title: 'Electrical and management team member, ARC’23 rover', issuer: 'Military Institute of Science and Technology', date: '2023' },
  { title: 'Certificate of Appreciation, AUST Rover Challenge', issuer: 'AUST Inter University Robotics Carnival', date: '2022' },
  { title: 'Case Competition, Lead The Future 2025', issuer: 'MIST Innovation Club', date: 'Mar 2025' },
  { title: 'Campus Ambassador', issuer: 'Department of Mechatronics and Industrial Engineering, CUET', date: 'May 2025' },
  { title: 'Pathfinder and Campus Ambassador', issuer: 'Robotics Club of BRAC University', date: '' },
  { title: 'UIU CSE Fest 2024', issuer: 'United International University', date: '2024' },
  { title: 'Soccer Bot segment', issuer: 'AUST Robotics Club', date: 'Mar 2022' },
  { title: 'Volunteer, Leetcon (HackMeIfYouCan)', issuer: 'Leetcon', date: '2023' },
  { title: 'Participant, Independence Day Programming Contest', issuer: 'Team MIST_Akatsuki', date: '2023' },
]

export const clubs = [
  { role: 'Vice President, Event Management and Photography', org: 'MIST Computer Club', period: 'Jul 2025 – May 2026' },
  { role: 'Treasurer', org: 'MIST Cyber Security Club', period: 'Jun 2025 – May 2026' },
  { role: 'Supervisor', org: 'MIST Cyber Security Club', period: 'May 2023 – Jun 2025' },
  { role: 'Member', org: 'MIST Computer Club', period: 'Apr 2022 – Jul 2025' },
]
