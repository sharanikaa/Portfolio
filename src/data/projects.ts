import type { ProjectItem } from '../types/portfolio';

export const projectsData: ProjectItem[] = [
  {
    id: "matern-ai",
    number: "01",
    category: "AI / MACHINE LEARNING",
    title: "MaternAI",
    subtitle: "AI-Based Maternal Health Risk Prediction System",
    description: "An end-to-end machine learning system for real-time maternal health risk assessment.",
    result: "95.8% Accuracy • 0.96 F1 Score",
    technologies: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask",
      "REST API"
    ],
    highlights: [
      "95.8% Accuracy",
      "0.96 F1 Score",
      "Real-time risk prediction",
      "REST API deployment"
    ],
    architecture: [
      "Data Preprocessing",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "Cross-Validation",
      "Explainability",
      "Flask REST API",
      "Model Deployment"
    ],
    githubUrl: "https://github.com/sharanikaa/MaternAI",
    liveDemoUrl: "https://maternai.onrender.com/"
  },
  {
    id: "data-feedback-platform",
    number: "02",
    category: "CLOUD / AWS",
    title: "DATA Feedback Platform",
    subtitle: "AWS Cloud Architecture & CI/CD",
    description: "A cloud-based feedback platform designed for DATA Club events to digitally collect, manage, and store participant feedback.",
    technologies: [
      "AWS",
      "EC2",
      "Auto Scaling",
      "ALB",
      "API Gateway",
      "Lambda",
      "DynamoDB",
      "S3",
      "VPC",
      "CodePipeline"
    ],
    highlights: [
      "Serverless backend",
      "Auto Scaling",
      "CI/CD pipeline",
      "DynamoDB storage"
    ],
    architecture: [
      "Users",
      "Application (EC2 + ALB)",
      "API Gateway",
      "Lambda",
      "DynamoDB"
    ],
    githubUrl: "https://github.com/sharanikaa/DATA-Feedback-Application"
  },
  {
    id: "job-application-serverless",
    number: "03",
    category: "SERVERLESS / AWS",
    title: "Job Application Serverless Web App",
    subtitle: "Serverless Recruitment Platform on AWS",
    description: "A serverless web application that allows applicants to submit job applications and upload resumes, while recruiters can securely view application data and access submitted resumes through a web portal.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "AWS S3",
      "AWS Lambda",
      "Python",
      "API Gateway",
      "DynamoDB"
    ],
    highlights: [
      "Resume upload to S3",
      "DynamoDB storage",
      "Recruiter portal",
      "Serverless architecture"
    ],
    architecture: [
      "S3 Static Website",
      "API Gateway",
      "AWS Lambda",
      "DynamoDB",
      "S3 Resume Storage"
    ],
    features: [
      "Job application form submission",
      "Resume upload and storage in S3",
      "Application data stored in DynamoDB",
      "Recruiter portal to view applications",
      "Serverless backend",
      "Scalable and cost-efficient system"
    ],
    deployment: [
      "Create S3 bucket for static website hosting",
      "Upload frontend files",
      "Create DynamoDB table",
      "Create S3 bucket for resume storage",
      "Create Python Lambda functions",
      "Create API Gateway endpoints",
      "Configure CORS",
      "Connect API endpoints to the frontend"
    ],
    githubUrl: "https://github.com/sharanikaa/Job-Application-Serverless-Web-Application"
  }
];
