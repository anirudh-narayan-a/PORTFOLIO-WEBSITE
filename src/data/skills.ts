export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "C", "C++", "SQL (PostgreSQL)", "JavaScript", "HTML/CSS"],
  },
  {
    category: "Frameworks",
    items: ["React", "Node.js", "Flask", "FastAPI", "WordPress", "Material-UI"],
  },
  {
    category: "Developer Tools",
    items: ["Git", "Docker", "TravisCI", "Google Cloud Platform", "VS Code", "PyCharm", "IntelliJ", "Eclipse"],
  },
  {
    category: "Libraries",
    items: ["pandas", "NumPy", "Matplotlib"],
  },
  {
    category: "Domains",
    items: ["Machine Learning", "Computer Vision", "Cybersecurity", "Biometric Systems"],
  },
  {
    category: "Leadership & Soft Skills",
    items: ["Business Development", "Marketing Strategy", "Client Relationship Management", "Market Research", "Public Communication"],
  },
];
