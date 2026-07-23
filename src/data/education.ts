export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  location: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Technology, Computer Science and Engineering",
    institution: "College of Engineering Trivandrum",
    period: "September 2023 — Present",
    location: "Trivandrum, Kerala",
  },
  {
    degree: "Higher Secondary Education",
    institution: "St. Mary's HSS, Pattom",
    period: "July 2020 — June 2022",
    location: "Trivandrum",
  },
];

export type ClubActivity = {
  name: string;
  description: string;
};

export const clubs: ClubActivity[] = [
  {
    name: "CETALKS",
    description: "The official college radio of College of Engineering Trivandrum.",
  },
  {
    name: "SCORE@CET",
    description: "The official research club of College of Engineering Trivandrum.",
  },
];

export const achievements = [
  {
    title: "2nd Prize, CETAA Project Expo",
    description: "Awarded for Detectra, an AI-driven drug detection system built on IR spectral data.",
  },
];
