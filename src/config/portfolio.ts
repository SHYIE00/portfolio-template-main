// ============================================================
// PORTFOLIO CONFIG — Edit this file to customize everything!
// ============================================================

export const portfolio = {
  // ----------------------------------------------------------
  // Personal Info
  // ----------------------------------------------------------
  name: "John Carlo Q. Suansing",
  initials: "JC",
  role: "Full Stack Developer",
  location: "Davao City, Philippines",
  bio: "I am a Computer Science student with a strong interest in technology, software development, and problem-solving. Throughout my academic journey, I have gained knowledge and hands-on experience in programming through different subjects that helped me understand both the theoretical and practical side of computing.",
  shortBio: "Full Stack Developer based in Davao City, building clean and performant web experiences.",
  avatar: "/me.png", // Place your photo in /public/avatar.jpg
  available: true, // Set to false to hide "Available for work" badge

  // ----------------------------------------------------------
  // Contact & Social
  // ----------------------------------------------------------
  email: "johncarloqsuansing@gmail.com",
  github: "https://github.com/SHYIE00",
  linkedin: "https://www.linkedin.com/in/john-carlo-q-suansing-60a33b397/",
  twitter: "https://twitter.com/SHY0_0",
  kofi: "https://ko-fi.com/suansing",

  // ----------------------------------------------------------
  // Skills
  // ----------------------------------------------------------
  skills: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Git",
    "Figma",
    "REST APIs",
    "Django",
    "javascript",
    "Python",
    "MySQL",
    "PHP",
    "HTML",
    "CSS",
    "MongoDB",
    "flask",
    
  ],

  // Tech stack logos shown in the animated strip (name + icon key)
  techStack: [
    { name: "Next.js" },
    { name: "React" },
    { name: "TypeScript" },
    { name: "Tailwind CSS" },
    { name: "Node.js" },
    { name: "Git" },
    { name: "Figma" },
    { name: "Django" },
    { name: "Python" },
    { name: "MySQL" },
    { name: "PHP" },
    { name: "HTML" },
    { name: "CSS" },
    { name: "MongoDB" },
    { name: "Flask" },
  ],

  // ----------------------------------------------------------
  // Projects
  // ----------------------------------------------------------
  projects: [
    {
      id: 1,
      title: "Citiescape",
      description:
        "A Room Booking Management System is a software application that allows users to reserve rooms, check availability, and manage booking schedules efficiently.",
      image: "/projects/saas-dashboard.jpg",
      tech: ["Laravel", "JavaScript", "CSS",],
      github: "https://github.com/SHYIE00/Citiescape",
      live: "",
      category: "Web",
      featured: true,
    },
    {
      id: 2,
      title: "Car Recommendation AI Automation",
      description:
        "A Car Recommendation AI Automation is a system that uses artificial intelligence to analyze user preferences and automatically suggest the most suitable cars based on factors like budget, features, and usage needs.",
      image: "/projects/ecommerce.jpg",
      tech: [ "HTML", "JavaScript", "Firebase", "CSS"],
      github: "https://github.com/SHYIE00/smartcarbot",
      live: "",
      category: "Web",
      featured: true,
    },
    {
      id: 3,
      title: "Mobile Application (Food Ordering - Flutter)",
      description:
        "A Mobile Application (Food Ordering – Flutter) is a cross-platform app built using Flutter that allows users to browse menus, place food orders, and manage deliveries through a fast and user-friendly interface on both Android and iOS devices.",
      image: "/projects/task-manager.jpg",
      tech: ["XML", "Dart", "Firebase"],
      github: "https://github.com/SHYIE00/flutter_project",
      live: "",
      category: "Mobile",
      featured: true,
    },
    {
      id: 4,
      title: "Library Management System",
      description:
        "A library management system is a software application designed to efficiently manage library operations such as adding, updating, searching, borrowing, and returning books while keeping track of users and inventory in a structured database.",
      image: "/projects/design-system.jpg",
      tech: ["XAMPP", "PHP", "CSS", "SQL"],
      github: "https://github.com/SHYIE00/library-system",
      live: "",
      category: "Open Source",
      featured: false,
    },
  ],

  // ----------------------------------------------------------
  // Experience
  // ----------------------------------------------------------
  experience: [
    {
      company: "Client",
      role: "Full Stack Developer",
      period: "2022",
      location: "Davao City, Philippines",
      description:
        "Developed and maintained responsive websites Developed and maintained responsive websites for multiple clients based on their requirements. Collaborated with clients to gather requirements and provide regular updates on project progress. Implemented features and fixed bugs to ensure optimal performance and user experience.",
      tech: ["PHP", "HTML", "JavaScript"],
    },
  ],

  // ----------------------------------------------------------
  // Education
  // ----------------------------------------------------------
  education: [
    {
      institution: "University of Mindanao",
      degree: "B.S. Computer Science",
      period: "4th Year",
      description:
        "I am a 4th-year Bachelor of Science in Computer Science (BSCS) student with a strong foundation in programming, software development, and problem-solving. I have experience working with web development technologies, databases, and system design through academic projects and personal work. I am continuously improving my skills in building efficient, user-friendly, and scalable applications while preparing for a career in the tech industry.",
    },
  ],

  // ----------------------------------------------------------
  // Project filter categories
  // ----------------------------------------------------------
  categories: ["All", "Web", "Mobile", "UI", "Open Source"],
} as const;

export type Project = typeof portfolio.projects[number];
export type Experience = typeof portfolio.experience[number];
export type Education = typeof portfolio.education[number];
