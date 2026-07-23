export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Intern",
    org: "Kerala State IT Mission",
    period: "June 2026 — Present",
    points: [
      "Developing a biometric identity-verification system enabling secure digital identity registration and verification at state scale.",
      "Implementing facial biometric matching and automated identity-document processing to raise verification accuracy while reducing manual review.",
      "Building a role-based identity management platform with centralized record management, verification history, and secure authentication.",
    ],
  },
  {
    role: "Business Development Lead",
    org: "Talrop",
    period: "June 2024 — Present",
    points: [
      "Driving business development through strategic partnerships and outreach initiatives.",
      "Owning client onboarding and relationship management end-to-end.",
      "Identifying growth opportunities through structured market research and analysis.",
    ],
  },
  {
    role: "Marketing Head",
    org: "PGBEE",
    period: "January 2025 — Present",
    points: [
      "Leading marketing strategy for a student-accommodation platform connecting students with verified PGs and hostels.",
      "Designing location, budget, and amenity-based comparison flows to improve discovery and decision-making.",
      "Running market research to continuously refine campaigns and improve student engagement.",
    ],
  },
];
