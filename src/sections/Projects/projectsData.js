export const projects = [

  {
    id: 1,
    title: "MindCare",
    subtitle: "AI Mental Health Assessment Platform",
    description: "An AI-powered mental health assessment platform that uses natural language processing and sentiment analysis to evaluate emotional well-being. Built with React, Python, and TensorFlow, it provides personalized insights and coping strategies based on user input. The platform features a secure authentication system, real-time chat with AI counselors, progress tracking dashboards, anonymous community forums, and direct integration with licensed therapists. Users can take weekly assessments to monitor their emotional trends and receive tailored mindfulness exercises, journaling prompts, and emergency resource referrals when needed.",
    tech: ["React", "Python", "TensorFlow", "NLP"],
    github: "https://github.com/yashi/mindcare",
    demo: "https://mindcare-demo.vercel.app"
  },

  {
    id: 2,
    title: "MediChain",
    subtitle: "Blockchain Healthcare Record System",
    description: "A decentralized healthcare record management system leveraging blockchain technology for secure, immutable patient data storage. Built on Ethereum smart contracts with IPFS for distributed file storage, the platform gives patients full ownership and control over their medical records. Features include granular access control (patients grant time-limited read permissions to specific providers), cross-hospital interoperability via HL7 FHIR standards, encrypted telemedicine session logs, automated insurance claim processing, and a unified dashboard for managing appointments, prescriptions, lab results, and billing history across multiple healthcare providers.",
    tech: ["Solidity", "React", "Node.js", "IPFS"],
    github: "https://github.com/yashi/medichain",
    demo: "https://medichain-demo.vercel.app"
  },

  {
    id: 3,
    title: "Recipe AI",
    subtitle: "AI Powered Recipe Recommendation",
    description: "A smart recipe recommendation engine that uses computer vision to identify ingredients from photos and machine learning to suggest personalized recipes. Users can snap a photo of their fridge or pantry ingredients and the system — powered by OpenCV and a custom-trained YOLO model — recognizes each item with high accuracy. The recommendation algorithm considers dietary restrictions, cuisine preferences, cooking skill level, and past ratings to suggest tailored recipes from a growing database. Additional features include step-by-step voice-guided cooking instructions, automated grocery list generation, nutritional breakdowns, serving size scaling, and meal planning calendars that optimize recipes across a week to reduce food waste.",
    tech: ["Python", "OpenCV", "React", "ML"],
    github: "https://github.com/yashi/recipe-ai",
    demo: "https://recipe-ai-demo.vercel.app"
  }

];
