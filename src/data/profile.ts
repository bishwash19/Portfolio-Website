export const profile = {
  name: "Bishwash Kafle",
  firstName: "Bishwash",
  lastName: "Kafle",
  role: "Computer Science & Engineering student",
  identity: "Full-stack developer & AI/ML researcher",
  headerTagline: "CS student",
  location: "Lalbandi, Nepal",
  collegeLocation: "Changunarayan, Bhaktapur, Nepal",
  email: "bishwashkafle11@gmail.com",
  timezone: "Asia/Kathmandu",
  cvPath: "/Bishwash-Kafle-CV.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/bishwash19", handle: "bishwash19" },
    { label: "LinkedIn", href: "https://linkedin.com/in/bishwashk", handle: "bishwashk" },
  ],
  languages: [
    { name: "Nepali", level: "Native" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Fluent" },
  ],
  strengths: ["Problem solving", "Leadership", "Teamwork", "Creativity", "Presentation"],
  // Copy below is written from the CV. Facts only; nothing here is invented.
  hero: {
    accent: "I build web systems and train image models small enough to run on cheap hardware.",
    support:
      "Computer Science & Engineering student at Nepal Engineering College, 2023 batch. Full-stack web developer, AI/ML research in progress, and President of the IEEE nec Student Branch.",
  },
  about: {
    // Written by Bishwash. "IEEE nec" is rendered with an italic "nec" on the page.
    statement:
      "I’m a Computer Science student at Nepal Engineering College, interested in building practical software and exploring applied AI.",
    accent: "",
    paragraphs: [
      "I’ve worked on full-stack projects, including a pharmacy management system as part of a college team. I’m also currently researching image classification for identifying wild animals, exploring models that could eventually run on TinyML hardware.",
      "Outside of coursework, I’m the President of the IEEE nec Student Branch, having previously served as its WebMaster. I enjoy working on technical projects, learning new things, and contributing to the community around me.",
    ],
  },
  contact: {
    note: "Email is the fastest way to reach me. I am in Lalbandi, Nepal, on Nepal time.",
  },
};

export type Profile = typeof profile;
