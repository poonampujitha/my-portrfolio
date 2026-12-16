export const projects = [
  {
    number: "01",
    name: "HireLens AI",
    category: "AI-powered full-stack application",
    status: "In development",
    description:
      "An AI-powered job and resume analysis platform designed to help candidates understand how their resumes align with job descriptions and identify skills to improve.",
    problem:
      "Job seekers often struggle to identify gaps between their resumes and target job descriptions, and to organize applications and preparation in one place.",
    solution:
      "A web application that brings resume analysis, job matching, application tracking, and a career-focused assistant into one workflow.",
    features: [
      "Resume upload and text extraction from PDF files",
      "AI-assisted resume analysis and job-description matching",
      "Skill-gap insights and preparation suggestions",
      "User authentication and protected application workflows",
      "Job and resume data management through REST APIs",
      "Retrieval-based career assistant foundation"
    ],
    stack: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"],
    github: "",
    demo: "",
    note: "Add repository and live-demo links after making them public. Describe only features that are working in the version you publish."
  },
  {
    number: "02",
    name: "Phishing Website Detection",
    category: "Machine learning · Cybersecurity",
    status: "Academic project",
    description:
      "A machine-learning project that classifies URLs as phishing or legitimate using URL-based features and supervised learning models.",
    problem:
      "Phishing URLs can imitate legitimate websites and mislead users into sharing sensitive information. Automated URL classification can help flag suspicious links.",
    solution:
      "Extract URL-related features and train classification models to distinguish phishing URLs from legitimate ones.",
    features: [
      "URL-based feature analysis",
      "Supervised classification workflow",
      "Random Forest and Gradient Boosting classifiers",
      "Model-based phishing versus legitimate URL prediction"
    ],
    stack: ["Python", "Machine Learning", "Random Forest", "Gradient Boosting", "Jupyter Notebook"],
    github: "https://github.com/poonampujitha/phishing-detection",
    demo: "",
    note: "Add verified evaluation metrics, dataset details, and a live demo only after checking the final project implementation."
  }
];
