import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FiMic,
  FiArrowRight,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";
import axios from "axios";

function Interview() {
  const location = useLocation();
  const navigate = useNavigate();

  const role = location.state?.role || "Frontend Developer";
  const experience = location.state?.experience || "Fresher";

  const questions = location.state?.questions || [];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  
  // If no questions were received
  if (!questions.length) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
        <div className="text-center">
          <FiAlertCircle className="text-red-400 text-5xl mx-auto mb-5" />

          <h1 className="text-2xl font-bold">No Interview Questions Found</h1>

          <p className="text-slate-400 mt-3">Please create a new interview.</p>

          <button
            onClick={() => navigate("/create-interview")}
            className="mt-6 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 transition"
          >
            Create Interview
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion]?.question;

const handleNext = async () => {
  if (!answer.trim()) {
    alert("Please enter your answer before continuing.");
    return;
  }

  const updatedAnswers = [
    ...answers,
    {
      question: question,
      answer: answer,
    },
  ];

  if (currentQuestion === questions.length - 1) {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/ai/evaluate-interview`,
        {
          role,
          experience,
          questions,
          answers: updatedAnswers,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/interview-result", {
        state: {
          role,
          experience,
          questions,
          answers: updatedAnswers,
          evaluation: response.data.evaluation,
        },
      });
    } catch (error) {
      console.error("Evaluation Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to evaluate interview"
      );
    } finally {
      setLoading(false);
    }

    return;
  }

  setAnswers(updatedAnswers);
  setAnswer("");
  setCurrentQuestion((prev) => prev + 1);
};

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">
              Interview
              <span className="text-violet-500">Ace</span>
              <span className="text-slate-400"> AI</span>
            </h1>

            <p className="text-sm text-slate-500 mt-1">
              {role} • {experience}
            </p>
          </div>

          <div className="text-sm text-slate-400">
            Question {currentQuestion + 1} / {questions.length}
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="max-w-5xl mx-auto px-6 pt-8">
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-violet-600 transition-all duration-500"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Interview */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* AI Question */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 shrink-0 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold">
            AI
          </div>

          <div className="flex-1">
            <p className="text-sm text-violet-400 font-medium mb-2">
              AI Interviewer
            </p>

            <div className="rounded-2xl rounded-tl-none bg-white/[0.05] border border-white/10 p-6">
              <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
                {question}
              </h2>

              {/* Question category */}
              {questions[currentQuestion]?.category && (
                <div className="flex gap-2 mt-5">
                  <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-300">
                    {questions[currentQuestion].category}
                  </span>

                  {questions[currentQuestion]?.difficulty && (
                    <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-400">
                      {questions[currentQuestion].difficulty}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Answer */}
        <div className="mt-10">
          <label className="block text-sm text-slate-400 mb-3">
            Your Answer
          </label>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows={8}
            className="w-full resize-none rounded-xl bg-slate-900 border border-slate-700 p-5 text-white outline-none focus:border-violet-500 transition"
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
            {/* Voice */}
            <button
              type="button"
              className="w-full sm:w-auto px-5 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-white/5 transition flex items-center justify-center gap-2"
            >
              <FiMic />
              Voice Answer
            </button>

            {/* Next */}
            <button
              onClick={handleNext}
              disabled={loading}
              className="w-full sm:w-auto px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 transition font-semibold flex items-center justify-center gap-2"
            >
              {loading
                ? "Evaluating..."
                : currentQuestion === questions.length - 1
                  ? "Finish Interview"
                  : "Next Question"}

              {currentQuestion === questions.length - 1 ? (
                <FiCheckCircle />
              ) : (
                <FiArrowRight />
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Interview;
