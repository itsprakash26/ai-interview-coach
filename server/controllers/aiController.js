const { GoogleGenAI } = require("@google/genai");
const Interview = require("../models/Interview");

console.log(
  "Gemini API Key Loaded:",
  !!process.env.GEMINI_API_KEY
);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateInterviewQuestions = async (req, res) => {
  try {
    const { role, experience } = req.body;

    if (!role || !experience) {
      return res.status(400).json({
        success: false,
        message: "Role and experience are required",
      });
    }

    const prompt = `
You are an expert technical interviewer.

Create exactly 5 interview questions for:

Role: ${role}
Experience Level: ${experience}

Requirements:

- Questions should be suitable for a real job interview.
- Mix technical and practical questions.
- For a fresher, keep the difficulty beginner to intermediate.
- Do not provide answers.
- Each question must contain:
  question
  category
  difficulty
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text.trim();

    const questions = JSON.parse(text);

    res.status(200).json({
      success: true,
      questions,
    });

  } catch (error) {
    console.error("❌ GEMINI ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate interview questions",
    });
  }
};
const evaluateInterview = async (req, res) => {
  try {
    const { role, experience, questions, answers } = req.body;

    // Validation
    if (
      !role ||
      !experience ||
      !questions ||
      !answers
    ) {
      return res.status(400).json({
        success: false,
        message: "Role, experience, questions and answers are required",
      });
    }

    const prompt = `
You are an expert technical interviewer.

Evaluate the following interview.

Role: ${role}
Experience Level: ${experience}

INTERVIEW QUESTIONS:
${JSON.stringify(questions, null, 2)}

CANDIDATE ANSWERS:
${JSON.stringify(answers, null, 2)}

Evaluate the candidate based on:

1. Technical knowledge
2. Communication
3. Problem solving
4. Accuracy
5. Relevance of answers

Give scores from 0 to 100.

Return ONLY valid JSON in exactly this structure:

{
  "overallScore": 75,
  "technicalScore": 80,
  "communicationScore": 70,
  "problemSolvingScore": 75,
  "strengths": [
    "Strong understanding of JavaScript fundamentals",
    "Good communication"
  ],
  "improvements": [
    "Improve React performance concepts",
    "Give more detailed examples"
  ],
  "feedback": "Overall feedback about the candidate",
  "questionFeedback": [
    {
      "question": "Question text",
      "score": 80,
      "feedback": "Feedback about this answer"
    }
  ]
}

Important:
- Scores must be numbers between 0 and 100.
- strengths must be an array of strings.
- improvements must be an array of strings.
- questionFeedback must contain feedback for every question.
- Do not include markdown.
- Return ONLY JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const evaluation = JSON.parse(response.text);

    // Save interview to MongoDB
    const interview = await Interview.create({
      user: req.user.id,

      role,
      experience,

      questions,
      answers,

      overallScore: evaluation.overallScore,

      technicalScore: evaluation.technicalScore,

      communicationScore:
        evaluation.communicationScore,

      problemSolvingScore:
        evaluation.problemSolvingScore,

      strengths: evaluation.strengths,

      improvements: evaluation.improvements,

      feedback: evaluation.feedback,

      questionFeedback:
        evaluation.questionFeedback,
    });

    res.status(200).json({
      success: true,
      interviewId: interview._id,
      evaluation,
    });

  } catch (error) {
    console.error("❌ GEMINI EVALUATION ERROR:");
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error.message || "Failed to evaluate interview",
    });
  }
};

module.exports = {
  generateInterviewQuestions,
  evaluateInterview,
};