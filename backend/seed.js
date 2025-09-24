const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

// Project data from frontend
const projectsData = [
  {
    id: 1,
    title: "Brain Tumor MRI Classification using U-Net Architecture",
    period: "September 2025",
    technologies: ["CNN", "TensorFlow", "Gradio", "U-Net", "Python"],
    description: "Built a modular deep learning pipeline using a custom U-Net model with Dice-based loss for brain tumor segmentation from MRI scans.",
    achievements: [
      "Achieved over 90% Dice accuracy",
      "Instant, interpretable segmentation across four tumor classes",
      "Real-time image upload and visualization with Gradio web app",
      "Structured data loading with adaptive training callbacks"
    ],
    problem: "Manual segmentation of brain tumors from MRI scans is slow and inconsistent, limiting timely diagnosis across tumor types.",
    solution: "Developed an automated segmentation system with user-friendly interface for medical professionals.",
    impact: "Enabled instant medical diagnosis with high accuracy, demonstrating scalable deployment of medical AI.",
    githubLink: "https://github.com/vishnu-data/MRI-Brain-Tumor-Segmentation-with-U-Net",
    liveLink: "#",
    category: "Deep Learning"
  },
  {
    id: 2,
    title: "Multi-Document RAG QA System Chat Bot",
    period: "August 2025",
    technologies: ["LangChain", "Hugging Face", "FAISS", "Python", "Gradio"],
    description: "Built a Retrieval-Augmented Generation pipeline for efficient information retrieval from extensive unstructured document repositories.",
    achievements: [
      "20% reduction in GPU RAM footprint through optimization",
      "Support for larger document sets on single workstation",
      "Clean, responsive UI for non-technical users",
      "Modular code architecture for easy maintenance"
    ],
    problem: "Inefficient information retrieval from extensive unstructured document repositories resulted in delayed and imprecise query responses.",
    solution: "Created a RAG pipeline with vector embeddings for similarity search and batch processing optimization.",
    impact: "Transformed document querying experience with faster, more accurate responses and reduced resource consumption.",
    githubLink: "https://github.com/vishnu-data/Multi-Document-Rag-Model-Chat-Bot",
    liveLink: "#",
    category: "NLP & AI"
  },
  {
    id: 3,
    title: "Credit Card Fraud Detection System",
    period: "November 2024",
    technologies: ["Scikit-learn", "XGBoost", "Random Forest", "SMOTE", "Python"],
    description: "Developed a modular Python pipeline for detecting evolving fraud patterns in highly imbalanced credit card transaction datasets.",
    achievements: [
      "99% accuracy score achieved",
      "Improved fraud detection recall from 78% to 93%",
      "22% reduction in false positives",
      "40% faster prototype iteration time"
    ],
    problem: "Manual and rule-based methods struggled to detect evolving fraud patterns in large, highly imbalanced credit card transaction datasets.",
    solution: "Applied advanced ML techniques including SMOTE oversampling and hyperparameter-tuned ensemble models with stratified cross-validation.",
    impact: "Significantly enhanced fraud detection capabilities while reducing false alarms and development time.",
    githubLink: "https://github.com/vishnu-data/Credit_Card_Fraud_Detection",
    liveLink: "#",
    category: "Machine Learning"
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Clear existing data
    console.log('Clearing existing projects...');
    await Project.deleteMany({});

    // Insert new data
    console.log('Inserting project data...');
    const projects = await Project.insertMany(projectsData);

    console.log(`Successfully seeded ${projects.length} projects:`);
    projects.forEach(project => {
      console.log(`- ${project.title} (ID: ${project.id})`);
    });

    console.log('Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();