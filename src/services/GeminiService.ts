import { GoogleGenerativeAI } from "@google/generative-ai";
import { ResumeAnalysis } from "../types/analysis";

const genAI = new GoogleGenerativeAI(
  process.env.EXPO_PUBLIC_GEMINI_API_KEY || ""
);

export const analyzeResumeWithGemini = async (
  resumeText: string
): Promise<ResumeAnalysis> => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `You are a senior ATS recruiter,
hiring manager and interview coach.

Analyze this resume.

Evaluate:

1. ATS compatibility
2. Technical skills
3. Missing skills
4. Missing keywords
5. Resume structure
6. Interview readiness

Return ONLY valid JSON.

{
  "atsScore": number,
  "strengths": [],
  "weaknesses": [],
  "missingSkills": [],
  "missingKeywords": [],
  "suggestedHeadline": "",
  "improvedSummary": "",
  "interviewReadiness": number,
  "priorityImprovements": [],
  "interviewQuestions": [
    {
      "question": "",
      "difficulty": "",
      "suggestedAnswer": ""
    }
  ]
}`;

  const result = await model.generateContent(prompt);

  const text = result.response.text();

  const cleaned = text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleaned);
};