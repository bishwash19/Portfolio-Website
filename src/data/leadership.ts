export type LeadershipRole = {
  role: string;
  organization: string;
  organizationParts: { pre: string; italic: string; post: string };
  institution: string;
  period: string;
  current: boolean;
  logo: string;
  logoAlt: string;
  points: string[];
};

export const leadership: LeadershipRole[] = [
  {
    role: "President",
    organization: "IEEE nec Student Branch",
    organizationParts: { pre: "IEEE ", italic: "nec", post: " Student Branch" },
    institution: "Nepal Engineering College",
    period: "Current",
    current: true,
    logo: "/logos/ieee-nec.svg",
    logoAlt: "IEEE nec Student Branch logo",
    points: [
      "Lead student-branch activities and collaborate with members to organize technical, educational and professional development programs.",
      "Coordinate with students and organizers to promote technical learning, teamwork, leadership and professional development.",
    ],
  },
  {
    role: "WebMaster",
    organization: "IEEE nec Student Branch",
    organizationParts: { pre: "IEEE ", italic: "nec", post: " Student Branch" },
    institution: "Nepal Engineering College",
    period: "Previous role",
    current: false,
    logo: "/logos/ieee-nec.svg",
    logoAlt: "IEEE nec Student Branch logo",
    points: [],
  },
];
