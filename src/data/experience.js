// src/data/experience.js
// Shared by the desktop and mobile Experience views.
export const experiences = [
  {
    company: 'ConceptDash',
    role: 'Software Developer',
    duration: 'May 2026 - Present',
    highlights: [
      'Build and ship features for three Play Store apps: Taskforce HRM (Flutter), Taskforce Construction and Taskforce One (React Native).',
      'Lead a team of 4 developers and interns.',
      'Built 360° photosphere capture and walkable 3D environments generated from images using computer vision.',
    ],
  },
  {
    company: 'Dextra Labs PVT LTD',
    role: 'Associate Software Developer',
    duration: 'Jan 2025 - Apr 2026',
    highlights: [
      'Delivered three production apps across healthcare and enterprise: InstaEvaluate, Field Express and Surgeons for Surgeons.',
      'Engineered camera-based (rPPG) heart-rate and SpO₂ monitoring, sustaining 60 FPS with Dart Isolates.',
      'Shipped full-stack features across Flutter, React Native, Angular, Node.js and Spring Boot, with real-time updates over WebSockets.',
    ],
  },
  {
    company: 'Cloudy ML PVT LTD',
    role: 'Flutter Developer',
    duration: 'Dec 2023 - Jan 2025',
    highlights: [
      'Led a team of 5 developers building the School Management and CloudyML e-learning platforms on Flutter mobile and web.',
      'Built quizzes, attendance, progress tracking, rewards, notifications and real-time chat.',
      'Improved performance with offline-first architecture and caching; contributed to Node.js APIs, MongoDB design and AWS deployments.',
    ],
  },
  {
    company: 'Mypcot Infotech PVT LTD',
    role: 'Flutter Developer Intern',
    duration: 'Aug 2023 - Oct 2023',
  },
  {
    company: 'Heyuva PVT LTD',
    role: 'Flutter Developer Intern',
    duration: 'Aug 2021 - Dec 2021',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toMonthIndex(label, now) {
  if (label.toLowerCase() === 'present') return now.getFullYear() * 12 + now.getMonth();
  const [month, year] = label.split(' ');
  return Number(year) * 12 + MONTHS.indexOf(month);
}

// Counts distinct calendar months, so a month shared by two jobs counts once.
function getExperience(experienceList, now) {
  const worked = new Set();
  experienceList.forEach(({ duration }) => {
    const [start, end] = duration.split(' - ').map((label) => toMonthIndex(label, now));
    for (let month = start; month <= end; month += 1) worked.add(month);
  });
  return { years: Math.floor(worked.size / 12), months: worked.size % 12 };
}

// "3 years 9 months"
export function calculateTotalExperience(experienceList, now = new Date()) {
  const { years, months } = getExperience(experienceList, now);
  const plural = (n, unit) => (n > 0 ? `${n} ${unit}${n > 1 ? 's' : ''}` : '');
  return [plural(years, 'year'), plural(months, 'month')].filter(Boolean).join(' ') || 'Less than a month';
}

// "3.9 years", written as years.months. Months 10 and 11 stay at .9 because
// "3.10" would read as less than "3.9".
export function formatExperienceShort(experienceList, now = new Date()) {
  const { years, months } = getExperience(experienceList, now);
  return `${months > 0 ? `${years}.${Math.min(months, 9)}` : years} years`;
}
