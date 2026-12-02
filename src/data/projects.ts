export type Project = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  status: string;
  summary: string;
  details: string[];
  technologies: string[];
  role: string;
  monogram: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "pharmacy-management-system",
    index: "01",
    title: "Web-Based Pharmacy Management System",
    shortTitle: "Pharmacy Management System",
    category: "Full-stack web application",
    status: "College team project",
    summary:
      "A full-stack system that supports day-to-day pharmacy operations and digital prescription management, with secure sign-in and role-based access.",
    details: [
      "Contributed across multiple areas of the system, from the interface to the data layer.",
      "Built the frontend with HTML, CSS and JavaScript, and the backend with Node.js and Express.js.",
      "Integrated MySQL for storage, bcrypt for secure password authentication and JSON Web Tokens for authorization.",
      "Implemented prescription file uploads with Multer so prescriptions can be managed digitally.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL", "bcrypt", "JWT", "Multer"],
    role: "Full-stack developer",
    monogram: "Rx",
  },
  {
    slug: "wildlife-classification-tinyml",
    index: "02",
    title: "Wildlife Classification & TinyML Research",
    shortTitle: "Wildlife Classification & TinyML",
    category: "AI/ML research",
    status: "Ongoing research",
    summary:
      "An image classification system for identifying wild animals, aimed at resource-constrained TinyML hardware, with the long-term goal of reducing human-wildlife conflict near jungle communities.",
    details: [
      "Experimenting with multiple machine learning models to compare classification accuracy and find one suited to TinyML deployment.",
      "Reviewing research papers to identify important model parameters, optimization techniques and fine-tuning strategies for TinyML.",
      "Currently in the model-selection phase, weighing model performance against deployment constraints before optimizing further.",
    ],
    technologies: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "NumPy", "Pandas"],
    role: "Researcher",
    monogram: "ML",
  },
];
