const portfolioData = {
  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "certificates", label: "Certificates" },
    { id: "education", label: "Education" },
    { id: "stats", label: "GitHub" },
    { id: "contact", label: "Contact" },
  ],
  hero: {
    name: "Michaela Masresha",
    title: "Computer Science Student & Full-Stack Developer",
    location: "Debre Berhan University",
    about: "Building polished web experiences with modern React and strong backend foundations.",
    phrases: [
      "React-focused UI design.",
      "Full-stack development with Node.js.",
      "Internship-ready product builder.",
    ],
    actions: [
      { label: "Contact Me", href: "#contact", type: "primary" },
      { label: "View Projects", href: "#projects", type: "secondary" },
    ],
  },
  socials: [
    { label: "GitHub", href: "https://github.com/MichaelaStudio", icon: "GH" },
    { label: "Email", href: "mailto:michaelamasresha6@gmail.com", icon: "@" },
  ],
  about: {
    description:
      "I am a Computer Science student at Debre Berhan University with a passion for building user-focused applications. I enjoy turning design ideas into fast, reliable web experiences by combining clean interfaces with robust backend logic.",
    highlights: [
      "Strong React and component-driven architecture.",
      "Experience with Node.js, Express.js, and PostgreSQL.",
      "Collaborative problem solver with disciplined code quality.",
      "Quick learner focused on internship-ready delivery.",
    ],
    university: "Debre Berhan University",
    email: "michaelamasresha6@gmail.com",
    github: "https://github.com/MichaelaStudio",
  },
  skills: [
    { name: "HTML", description: "Semantic and accessible markup.", proficiency: 95 },
    { name: "CSS", description: "Responsive layouts and polished animations.", proficiency: 95 },
    { name: "JavaScript", description: "Modern ES6+ scripting and dynamic UX.", proficiency: 90 },
    { name: "React", description: "Component-driven interfaces and hooks.", proficiency: 88 },
    { name: "Java", description: "Object-oriented programming and algorithms.", proficiency: 82 },
    { name: "Ruby", description: "Clean server-side logic and scripting.", proficiency: 78 },
    { name: "Node.js", description: "REST APIs and server applications.", proficiency: 85 },
    { name: "Express.js", description: "Backend routing and middleware architecture.", proficiency: 83 },
    { name: "PostgreSQL", description: "Reliable relational database design.", proficiency: 80 },
    { name: "Git", description: "Version control with disciplined workflows.", proficiency: 92 },
    { name: "GitHub", description: "Open source collaboration and repository management.", proficiency: 90 },
  ],
  projects: [
    {
      title: "E-Commerce Website",
      description: "Full-stack online shopping platform with product browsing, secure checkout, and order management.",
      tags: ["React", "Node.js", "PostgreSQL"],
      link: "#projects",
    },
    {
      title: "Student Management System",
      description: "Manage students, courses, and grades with organized dashboards and user controls.",
      tags: ["Ruby", "JavaScript", "Express.js"],
      link: "#projects",
    },
    {
      title: "Portfolio Website",
      description: "Modern personal portfolio that highlights skills, projects, and professional growth.",
      tags: ["React", "CSS", "Responsive"],
      link: "#projects",
    },
  ],
  certificates: [
    { title: "AI Fundamentals Certificate", issuer: "Online Tech Academy" },
    { title: "Web Development Certificate", issuer: "Front-End Institute" },
    { title: "Java Programming Certificate", issuer: "Tech Learning Hub" },
  ],
  education: {
    school: "Debre Berhan University",
    degree: "BSc Computer Science",
    period: "2025 - Present",
    details: [
      "Strong foundation in algorithms, data structures, and software engineering.",
      "Focused on full-stack web application development.",
      "Engaged in team projects and internship-level delivery.",
    ],
  },
  github: {
    stats: [
      { label: "Repositories", value: "12+", percent: 75 },
      { label: "Commits", value: "540+", percent: 85 },
      { label: "Active Projects", value: "8", percent: 65 },
    ],
    description: "Track my open source progress and repository growth on GitHub.",
  },
  contact: {
    heading: "Let’s build something together",
    description: "Send a message and I’ll reply as soon as possible. I’m ready to support internship tasks, collaborative projects, and innovative web development.",
  },
  footer: {
    copyright: "Built with React, Vite and enthusiasm.",
    credit: "Michaela Masresha",
  },
};

export default portfolioData;
