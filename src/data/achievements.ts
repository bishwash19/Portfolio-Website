export type Achievement = {
  kind: "Award" | "Certification" | "Participation";
  title: string;
  by?: string;
  description?: string;
};

export const achievements: Achievement[] = [
  {
    kind: "Award",
    title: "Winner, “One World, One Solution”",
    description:
      "Three-member team. We had one hour to prepare the slides and deliver a PechaKucha-style presentation.",
  },
  {
    kind: "Certification",
    title: "45-Hour Artificial Intelligence & Machine Learning Training",
    by: "Broadway Infosys",
  },
  {
    kind: "Participation",
    title: "Technical & professional development programs",
    description: "Certificates of participation and completion from several programs and events.",
  },
];
