export type Skill = {
  name: string;
  icon: string; // file name in /public/tech
  note: string; // short, CV-grounded context
};

export type SkillCategory = {
  label: string;
  items: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    label: "Languages",
    items: [
      { name: "C", icon: "c", note: "Programming language" },
      { name: "C++", icon: "cplusplus", note: "Programming language" },
      { name: "Java", icon: "java", note: "Programming language" },
      { name: "Python", icon: "python", note: "Wildlife classification research" },
    ],
  },
  {
    label: "Web",
    items: [
      { name: "HTML", icon: "html5", note: "Pharmacy system frontend" },
      { name: "CSS", icon: "css3", note: "Pharmacy system frontend" },
      { name: "JavaScript", icon: "javascript", note: "Pharmacy system frontend" },
      { name: "React", icon: "react", note: "Web technology" },
    ],
  },
  {
    label: "Backend & Database",
    items: [
      { name: "Node.js", icon: "nodejs", note: "Pharmacy system backend" },
      { name: "Express.js", icon: "express", note: "Pharmacy system backend" },
      { name: "MySQL", icon: "mysql", note: "Pharmacy system database" },
    ],
  },
  {
    label: "AI / ML",
    items: [
      { name: "NumPy", icon: "numpy", note: "Numerical computing" },
      { name: "Pandas", icon: "pandas", note: "Data handling" },
      { name: "TensorFlow", icon: "tensorflow", note: "Model experiments" },
      { name: "PyTorch", icon: "pytorch", note: "Model experiments" },
      { name: "Scikit-learn", icon: "scikitlearn", note: "Model comparison" },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "Git", icon: "git", note: "Version control" },
      { name: "GitHub", icon: "github", note: "Code hosting" },
      { name: "VS Code", icon: "vscode", note: "Editor" },
      { name: "Canva", icon: "canva", note: "Design work" },
      { name: "LaTeX", icon: "latex", note: "CV and résumé typesetting" },
    ],
  },
];

export const allSkills = skillCategories.flatMap((c) => c.items);
