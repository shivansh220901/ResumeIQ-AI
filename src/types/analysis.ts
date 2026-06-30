export interface ResumeAnalysis {
    atsScore: number;
    interviewReadiness: number;
  
    strengths: string[];
    weaknesses: string[];
  
    missingSkills: string[];
    missingKeywords: string[];
  
    suggestedHeadline: string;
    improvedSummary: string;
  
    priorityImprovements: string[];
  
    interviewQuestions: {
      question: string;
      difficulty: string;
      suggestedAnswer: string;
    }[];
  }

  export interface InterviewQuestion {
    question: string;
    difficulty: string;
    suggestedAnswer: string;
  }
  
  export interface ResumeAnalysis {
    atsScore: number;
    strengths: string[];
    weaknesses: string[];
    missingSkills: string[];
    missingKeywords: string[];
    suggestedHeadline: string;
    improvedSummary: string;
    interviewReadiness: number;
    priorityImprovements: string[];
    interviewQuestions: InterviewQuestion[];
  }