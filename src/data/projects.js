// src/data/projects.js
// Shared by the desktop and mobile Project views/modal so the content
// only ever lives in one place.
const projects = [
  {
    title: 'Two Souls',
    tag: 'COUPLES APP',
    gradient: 'linear-gradient(135deg, #ff6b9d, #c44569)',
    technologies: ['Flutter', 'Node.js', 'Firebase', 'PostgreSQL'],
    description: [
      'Privacy-first couples app: encrypted messaging, location sharing, shared timeline and streaks.',
      'Built an end-to-end encryption layer with per-message key ratcheting, so the server only ever stores ciphertext.',
      'Built the Flutter client and a Node.js backend with real-time events over WebSockets.',
      'Designed the full UI system and the subscription tiers.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1JsoLPBHjIddOgmgvm_KOsEX8mnTk418-?usp=sharing',
  },
  {
    title: 'No Bunk',
    tag: 'SCHOOL APP',
    gradient: 'linear-gradient(135deg, #1abc9c, #2ecc71)',
    technologies: ['Flutter', 'Node.js', 'Firebase', 'MongoDB', 'AWS EC2'],
    description: [
      'School app serving five roles: student, parent, teacher, admin and driver.',
      'Built attendance, results, report cards, timetables and event notices with real-time notifications.',
      'Gave parents live bus tracking alongside assignments and results.',
      'Added direct chat between students and mentors, backed by Node.js.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1OpOa7zzI1R-BQ8mxUTI1I-AVzTJpdWU1?usp=sharing',
  },
  {
    title: 'Admin Dashboard',
    tag: 'SCHOOL ADMIN',
    gradient: 'linear-gradient(135deg, #3498db, #00aaff)',
    technologies: ['Flutter', 'Node.js', 'Firebase', 'MongoDB', 'AWS EC2'],
    description: [
      'Web dashboard that moves day-to-day school administration off paper.',
      'Built fee, salary, vendor and inventory management in one portal.',
      'Added certificate and ID card generation, plus bulk user upload from Excel.',
      'Included bus assignment and tracking for transport staff.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1pWJriciP_M6_txESigJYqqLY7kLKr9r1?usp=sharing',
  },
  {
    title: 'E Learning Platform',
    tag: 'EDUCATION',
    gradient: 'linear-gradient(135deg, #e74c3c, #c0392b)',
    technologies: ['Flutter', 'Node.js', 'Firebase', 'MongoDB', 'AWS EC2'],
    description: [
      'Course platform with trial onboarding, video lessons, assignments and quizzes.',
      'Integrated video streaming through VdoCipher and YouTube.',
      'Built mentor, support and live-doubt chat.',
      'Added daily quizzes with a rewards system, a course store and downloadable certificates.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1B-vT13BvGl2MCyLcQUD7_PDe0OPQnBT_?usp=sharing',
  },
  {
    title: 'School Management App',
    tag: 'SELF PROJECT',
    gradient: 'linear-gradient(135deg, #f1c40f, #f39c12)',
    technologies: ['Flutter', 'GoLang', 'MongoDB', 'AWS S3', 'EC2'],
    description: [
      'Self-built school system with separate interfaces for admins, teachers, students and parents.',
      'Wrote the backend APIs in Go, with GetX for state management in Flutter.',
      'Hosted on AWS EC2 with S3 for image storage.',
      'Covers attendance, homework, fees, notices and timetables.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1YPNg7iJzhKXuH4ZtgLtmGf6i6AVu9VPF?usp=sharing',
  },
  {
    title: 'Data Card Application',
    paperLink: 'https://www.viva-technology.org/New/IJRI/2023/EXTC_05.pdf',
    tag: 'SECURITY',
    gradient: 'linear-gradient(135deg, #9b59b6, #8e44ad)',
    technologies: ['Flutter', 'Node.js', 'Firebase', 'AWS', 'IPFS'],
    description: [
      'Secure document sharing with view-only access through grouped “Data Cards”.',
      'Stored documents on IPFS for tamper-evident, decentralized storage.',
      'Added two-factor authentication and Firebase-based access control.',
      'The underlying research paper won a Best Paper Award.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1YiaUEgSga-NBLXpkaYKTfO5ndLYpCF0l?usp=sharing',
  },
  {
    title: 'Fingo News',
    tag: 'STOCK MARKET AI',
    gradient: 'linear-gradient(135deg, #0f2027, #2c5364)',
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'Claude/OpenAI/Gemini APIs', 'Redis/NodeCache'],
    description: [
      'Stock-market news platform that turns NSE (National Stock Exchange) filings into readable coverage.',
      'Built the filing scraper with near-continuous polling and webhook-triggered updates.',
      'Integrated multiple LLM providers with automatic fallback (Claude → OpenAI → Gemini → OpenRouter).',
      'Precomputed technical indicators nightly to keep stock screener responses under 50 ms.',
      'Used Next.js ISR, on-demand revalidation and dynamic Open Graph images for search and sharing.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1b5UDyS6_OJaXBg-Wc2sHAnTbzpXcHLcX?usp=sharing',
  },
  {
    title: 'ManSetu',
    tag: 'HEALTHTECH',
    gradient: 'linear-gradient(135deg, #00b894, #079992)',
    technologies: ['Full-stack Web & Mobile', 'Role-Based Access Control', 'Database Management'],
    description: [
      'Practice-management platform for therapists, counselors and wellness coaches.',
      'Implemented role-based access with separate workflows for practitioners, clients and admin staff.',
      'Built client records, session tracking, scheduling with reminders, and billing.',
      'Added secure client–practitioner messaging and practice analytics dashboards.',
    ],
    projectImagesLink: 'https://drive.google.com/drive/folders/1CAhW_Et8NAHQYUuWMV1uPJBsb3xCLEp4?usp=sharing',
  },
];

export default projects;
