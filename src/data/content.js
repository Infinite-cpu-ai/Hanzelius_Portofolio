export const profile = {
  name: 'Hanzelius',
  role: 'An Enthusiastic Full-Stack Developer.',
  tagline: 'I build premium digital experiences for Web & iOS.',
  badge: 'Informatics Student',
  intro:
    'Informatics student at Universitas Ciputra Surabaya with hands-on experience in full-stack web development (Laravel, SQL), mobile development (Kotlin, SwiftUI), and applied machine learning (Python). Detail-oriented and adaptable, with a growing focus on iOS development and AI.',
};

export const contact = {
  email: 'kwanhanzelius@gmail.com',
  phone: '+62 853 3634 8531',
  whatsapp: 'https://wa.me/6285336348531',
  github: 'https://github.com/Infinite-cpu-ai',
  linkedin: 'https://www.linkedin.com/in/hanzelius-3b4924394/',
};

export const skills = {
  'Programming Languages': ['Swift', 'Kotlin', 'Java', 'PHP', 'JavaScript/TypeScript', 'Python'],
  'Web & Mobile Development': ['Laravel', 'SwiftUI', 'Android Jetpack Compose', 'React', 'Next.js'],
  'Backend & Database': ['MySQL', 'PostgreSQL', 'Firebase', 'TiDB', 'Prisma', 'Cloudinary'],
  'Deployment, Tools & Testing': ['Vercel', 'Railway', 'SwiftTesting', 'XCTest', 'Git'],
};

export const education = [
  {
    school: 'Universitas Ciputra Surabaya',
    date: 'September 2024 - October 2028',
    major: 'Informatics - Full Stack Development',
    points: [
      'IPK: 3.74/4.00',
      'Related courses: Web Development (Laravel), Visual Programming (Kotlin), Mobile Apps Development (Swift), Software Engineering, and Statistics (Python).',
    ],
  },
  {
    school: 'SMA Katolik Santa Agnes Surabaya',
    date: 'July 2021 - June 2024',
    major: 'Science & Mathematics (MIPA)',
    points: ['3rd Place in Parallel Class Academic Ranking - Grade 11 & 12'],
  },
];

// To show a real certificate, put the picture in public/certificates/ and set
// certificate to its path, e.g. '/certificates/pkm-pm.jpg'.
export const awards = [
  {
    place: 1,
    title: '1st Place - Best Social Media, PKM-PM',
    description:
      'Program Kreativitas Mahasiswa. National competition hosted externally, participated across all Indonesian universities.',
    date: '2025',
    certificate: null,
  },
  {
    place: 2,
    title: '2nd Place - Management Days 10 Business Plan Competition',
    description: 'Theme: Strengthening Entrepreneurship through AI Implementation | National level',
    date: '2026',
    certificate: null,
  },
  {
    place: 2,
    title: '2nd Place - Morafest Business Plan Competition',
    description: 'Theme: "Empowering Minds, Advancing Ideas, Transforming the Future" | National level',
    date: '2026',
    certificate: null,
  },
];

export const organisations = [
  {
    title: 'Student Union of Informatics (SU IMT)',
    role: 'Secretary General (Sekretaris Jenderal)',
    date: 'June 2026 - Present',
    points: [
      "Oversaw administrative systems, correspondence, documentation, and meeting records for the department's student union.",
      'Coordinated between divisions to ensure timely completion of proposals and activity reports.',
    ],
  },
  {
    title: 'Universitas Ciputra Debate Society (UCDS)',
    role: 'Head of Department - Treasurer',
    date: 'September 2025 - June 2026',
    points: [
      "Managed the organization's financial records, budget planning, and fund disbursement for all UCDS activities.",
      'Coordinated with the executive board to ensure transparent and efficient financial operations.',
    ],
  },
];

export const projects = [
  {
    title: 'YukDebat',
    role: 'iOS Developer - Motion Archive, Case Building Notes, Gemini AI Integration',
    date: '2026',
    description:
      'A competitive debate application built for iOS using Swift and SwiftUI. Engineered a complex Case Building Notes system integrating Gemini AI for motion generation. Implemented Optimistic UI updates to prevent memory leaks with Firestore snapshot listeners and created a seamless transition from private drafts to public community notes.',
    features: [
      'Architected Protocol-Oriented data models before UI to ensure clean state management.',
      'Integrated Gemini AI for automated debate motion generation.',
      'Resolved hidden memory leaks with proper Firestore snapshot lifecycle management.',
      'Built a real-time experience governed by an admin-aware UI.',
    ],
    tags: ['Swift', 'SwiftUI', 'Firebase', 'Gemini AI', 'MVVM'],
    github: 'https://github.com/Jeruk-Kurej/YukDebat',
    image: '/assets/projects/yukdebat.png',
  },
  {
    title: 'Ruang Temu',
    role: 'Full-Stack Developer (Solo Project)',
    date: 'March - June 2026',
    description:
      'A marketplace platform connecting clients with architects. Architected an end-to-end full-stack web app focusing on a Real-Time Communication System with delivery and read receipts powered by WebSockets via Laravel Reverb.',
    features: [
      'Engineered real-time chat with three-state read receipts (sent, delivered, read) and a Quick Ask live board for guests.',
      'Implemented a centralized Architect Dashboard with dynamic profile listings and financial metrics aggregation.',
      'Integrated Midtrans payment gateway via webhook controller for seamless transactions.',
      'Optimized database queries with eager loading to resolve N+1 problems.',
    ],
    tags: ['Laravel', 'PHP', 'WebSockets', 'TiDB', 'Cloudinary', 'Vercel'],
    github: 'https://github.com/Infinite-cpu-ai/ruang_temu',
    link: 'https://ruang-temu-gold.vercel.app',
    image: '/assets/projects/ruangtemu.png',
  },
  {
    title: 'Dagify',
    role: 'Dashboard & Cashflow Developer',
    date: '2026',
    description:
      'An all-in-one food and beverage management iOS application. Built the Cashflow module for instant profit tracking, trend visualization, and professional PDF report generation.',
    features: [
      'Utilized Protocol-Oriented Programming (POP) for testable ViewModels and decoupled business logic.',
      'Engineered a cross-month navigation system with zero manual state synchronization.',
      'Designed a hybrid Swift UI/UIKit solution to fix native iOS PDF page orientation bugs.',
    ],
    tags: ['Swift', 'SwiftUI', 'Firebase', 'UIKit', 'POP'],
    github: 'https://github.com/Jeruk-Kurej/Dagify',
    image: '/assets/projects/dagify.png',
  },
  {
    title: 'CV. Lambang Karya Indah',
    role: 'Web Developer (Team Project)',
    date: 'November 2025 - Present',
    description: 'A modern company profile website with a custom Content Management System (CMS) and responsive page layouts.',
    features: [
      'Co-architected database design and frontend implementation.',
      'Structured application logic for efficient content delivery.',
      'Enforced version control best practices for team collaboration.',
    ],
    tags: ['Laravel', 'PHP', 'Tailwind CSS', 'MySQL'],
    github: 'https://github.com/TanggaRusakk/LKI',
    image: '/assets/projects/lki.png',
  },
];
