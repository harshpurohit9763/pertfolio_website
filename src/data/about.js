// src/data/about.js
// Shared by the desktop and mobile About views.
import { experiences, formatExperienceShort } from './experience';

export const BIO = [
  `I'm a Flutter Developer with ${formatExperienceShort(experiences)} of experience building production apps for Android, iOS and web from a single codebase. I've shipped healthcare, e-learning, school management and enterprise products, and led teams of up to 5 developers.`,
  "I work on the parts of Flutter that decide how an app feels: state management with Bloc, Riverpod and GetX, offline-first storage and caching, real-time updates over WebSockets, and smooth rendering. One example is a camera-based heart-rate and SpO₂ monitor that holds 60 FPS by moving the processing onto Dart Isolates.",
  "I can also build what sits behind the app, with Node.js APIs, Firebase, MongoDB and PostgreSQL, and I've worked in React Native codebases too. I'm looking for a Flutter role where I can own features from UI to store release.",
];

export const TECH_CATEGORIES = [
  {
    label: 'Flutter & Dart',
    items: ['Flutter', 'Dart', 'Flutter Web', 'Android', 'iOS', 'Dart Isolates', 'Responsive UI', 'Animations'],
  },
  {
    label: 'State Management & Architecture',
    items: ['Bloc', 'Riverpod', 'GetX', 'Provider', 'Clean Architecture', 'MVVM', 'GetIt', 'GoRouter'],
  },
  {
    label: 'Data & Offline-First',
    items: ['Drift', 'SQLite', 'Hive', 'Secure Storage', 'Caching', 'Offline-first architecture'],
  },
  {
    label: 'APIs, Real-Time & Firebase',
    items: ['REST APIs', 'Dio', 'WebSockets', 'Socket.IO', 'Firebase Auth', 'Push notifications (FCM)', 'Maps & location'],
  },
  {
    label: 'Release & Quality',
    items: ['Play Store', 'App Store', 'Git', 'CI/CD', 'Jenkins', 'SonarQube', 'Mixpanel'],
  },
  {
    label: 'Also Work With',
    items: ['React Native', 'Node.js', 'Go', 'Python', 'Spring Boot', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Computer vision', 'LLM integration'],
  },
];
