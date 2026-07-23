export type Project = {
  slug: string;
  title: string;
  period: string;
  category: "AI/ML" | "Cybersecurity" | "Computer Vision";
  description: string;
  features: string[];
  stack: string[];
  featured?: boolean;
  github?: string;
  demo?: string;
  award?: string;
};

export const projects: Project[] = [
  {
    slug: "detectra",
    title: "Detectra — AI-Powered Drug Detection System",
    period: "January 2025 — Present",
    category: "AI/ML",
    description:
      "A machine-learning system that identifies drug compounds directly from infrared spectral data, designed to classify multiple substances even when mixed in a single sample.",
    features: [
      "Multi-class and multi-label classification for mixed-sample drug identification",
      "Spectral preprocessing and feature engineering pipeline tuned for IR data",
      "Ensemble learning to improve classification accuracy over single-model baselines",
    ],
    stack: ["Python", "Machine Learning", "Ensemble Models", "Signal Processing"],
    featured: true,
    award: "2nd Prize — CETAA Project Expo",
    github: "https://github.com/",
    demo: "",
  },
  {
    slug: "packet-threat-classification",
    title: "Packet-Level Threat Classification",
    period: "February 2025 — Present",
    category: "Cybersecurity",
    description:
      "A real-time framework for classifying network threats at the packet level using ensemble machine learning, architected for sub-millisecond latency at 10 Gbps throughput.",
    features: [
      "Translated formal FSR/SRS requirements into a scalable detection architecture",
      "High-speed feature-extraction pipelines built for live network traffic",
      "Targeting sub-millisecond inference latency at 10 Gbps line rate",
    ],
    stack: ["Ensemble ML", "Network Security", "Python", "Real-Time Systems"],
    featured: true,
    github: "https://github.com/",
    demo: "",
  },
  {
    slug: "bioidentity",
    title: "BioIdentity — Facial Biometric Identity Verification",
    period: "June 2026 — Present",
    category: "Computer Vision",
    description:
      "A web-based biometric identity platform built for Kerala State IT Mission, combining facial recognition and document OCR to verify identity securely and at scale.",
    features: [
      "Facial feature extraction and matching via OpenCV, MediaPipe, Euclidean distance, and cosine similarity",
      "Identity document processing using EasyOCR for automated data capture",
      "Role-based access for Admin and Centre Users with activity logging and REST API integration",
    ],
    stack: ["Python", "Flask", "FastAPI", "OpenCV", "MediaPipe", "EasyOCR", "MySQL", "JavaScript"],
    featured: true,
    github: "https://github.com/",
    demo: "",
  },
];
