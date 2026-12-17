
export const projects = [
  {
    number: "01",
    name: "HiRLens AI: Career Intelligence & Job Application Copilot",
    category: "AI-powered full-stack application",
    status: "Personal project · Jan–Feb 2026",
    description:
      "An AI-powered career platform that analyzes resumes, matches them against job descriptions, identifies skill gaps, and provides interview preparation suggestions.",
    problem:
      "Candidates need a clear understanding of their resume quality and how closely their skills match a target job description.",
    solution:
      "Built a full-stack application integrating Gemini AI for resume analysis and job matching, with secure authentication and MongoDB data storage.",
    features: [
      "Resume PDF upload and text extraction using Multer and pdf-parse",
      "Gemini AI-powered resume scoring from 0–100",
      "Skill extraction and skill-gap detection",
      "Resume–job description matching",
      "Interview preparation suggestions",
      "JWT authentication and protected REST APIs",
      "MongoDB storage for user and resume data"
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Gemini AI", "JWT"],
    github: "",
    demo: "",
    note: "Currently in development."
  },
  {
    number: "02",
    name: "Phishing Website Detection using Machine Learning",
    category: "Machine learning · Cybersecurity",
    status: "Deployed · May–Jun 2025",
    description:
      "A machine learning web application that classifies URLs as phishing or legitimate using URL and webpage features.",
    problem:
      "Phishing websites imitate legitimate websites to trick users into sharing sensitive information.",
    solution:
      "Developed a Gradient Boosting classifier using 30 URL and webpage features and integrated automated feature extraction into a Flask web application.",
    features: [
      "Dataset containing 11,054 URLs",
      "Feature extraction using 30 URL and webpage features",
      "Gradient Boosting classification model",
      "80:20 stratified train-test split",
      "Achieved 95.39% accuracy",
      "Flask web application for live URL classification",
      "Deployed on Render"
    ],
    stack: ["Python", "Flask", "scikit-learn", "Pandas", "NumPy", "Gradient Boosting"],
    github: "https://github.com/poonampujitha/phishing-detection",
    demo: "https://phishing-detection-734q.onrender.com",
    note: "Live application deployed on Render."
  },
  {
    number: "03",
    name: "COLORIDO 2K26: College Event Management Platform",
    category: "Full-stack web application",
    status: "College project · Nov–Dec 2025",
    description:
      "A full-stack college event management platform supporting cultural and sports events, individual and team registrations, and administrative management.",
    problem:
      "Managing registrations across multiple college events requires a centralized system to organize participant information.",
    solution:
      "Developed a platform with event registration workflows, REST APIs, and an admin dashboard for managing registration records.",
    features: [
      "Platform supporting 15+ cultural and sports events",
      "Individual and team registration workflows",
      "Developed 10+ REST APIs",
      "Secure admin dashboard",
      "Search and manage registrations",
      "Export registration data"
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB Atlas"],
    github: "",
    demo: "",
    note: "Add public repository or live-demo link when available."
  }
];
