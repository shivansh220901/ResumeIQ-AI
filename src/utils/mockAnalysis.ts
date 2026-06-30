import { ResumeAnalysis } from "../types/analysis";

export const mockAnalysis: ResumeAnalysis = {
  atsScore: 84,

  interviewReadiness: 79,

  strengths: [
    "Strong React Native experience",
    "Good project portfolio",
    "TypeScript knowledge",
  ],

  weaknesses: [
    "Missing CI/CD experience",
    "Missing testing exposure",
  ],

  missingSkills: [
    "Jest",
    "Detox",
    "Fastlane",
  ],

  missingKeywords: [
    "Performance Optimization",
    "CI/CD",
    "Unit Testing",
  ],

  suggestedHeadline:
    "React Native Developer | TypeScript | Mobile Apps",

  improvedSummary:
    "Experienced React Native developer with expertise in building scalable mobile applications.",

  priorityImprovements: [
    "Add measurable achievements",
    "Add testing experience",
    "Improve ATS keywords",
  ],

  interviewQuestions: [
    {
      question:
        "What is the React Native bridge?",
      difficulty: "Medium",
      suggestedAnswer:
        "The bridge enables communication between JS and native layers.",
    },
  ],
};