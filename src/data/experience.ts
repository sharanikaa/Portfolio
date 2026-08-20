import type { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "AatonovaZ Technologies Pvt Ltd",
    role: "DevOps Intern",
    period: "Feb 2026 – July 2026",
    description: [
      "Containerized and orchestrated cloud-native services using Docker and Kubernetes.",
      "Worked on infrastructure monitoring and automated incident management.",
      "Built telemetry pipelines integrating Docker logs, Kubernetes events, host metrics, and application alerts.",
      "Improved system observability and accelerated root cause analysis."
    ],
    technologies: ["Docker", "Kubernetes", "Cloud Infrastructure", "Observability"]
  },
  {
    id: "exp-2",
    company: "Infosys Springboard",
    role: "AI Intern",
    period: "Oct 2024 – Dec 2024",
    description: [
      "Developed a Flask-based AI learning platform integrating the Gemini API.",
      "Built conversational AI functionality for automated doubt resolution.",
      "Designed RESTful APIs using Flask.",
      "Integrated Firebase and MySQL.",
      "Built responsive interfaces using HTML, CSS, and JavaScript."
    ],
    technologies: ["Python", "Flask", "Gemini API", "Firebase", "MySQL", "HTML", "CSS", "JavaScript"]
  }
];
