export type Education = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  detail?: string;
  logo?: string;
  logoAlt?: string;
};

export const education: Education[] = [
  {
    degree: "Bachelor's in Computer Science & Engineering",
    institution: "Nepal Engineering College",
    location: "Changunarayan, Bhaktapur, Nepal",
    period: "2023 — Present",
    status: "2023 Batch · Currently pursuing",
    detail: "Expected graduation October 2027",
    logo: "/logos/nec.svg",
    logoAlt: "Nepal Engineering College logo",
  },
  {
    degree: "+2 Science (Physics, Chemistry, Mathematics)",
    institution: "Janajyoti Model Secondary School",
    location: "Lalbandi, Sarlahi, Nepal",
    period: "Completed",
    status: "Grade A",
  },
];
