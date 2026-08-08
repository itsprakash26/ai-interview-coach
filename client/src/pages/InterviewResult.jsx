import { Link, useLocation } from "react-router-dom";
import {
  FiCheckCircle,
  FiArrowRight,
  FiAward,
  FiCode,
  FiMessageCircle,
  FiTrendingUp,
} from "react-icons/fi";

function InterviewResult() {
  const location = useLocation();

  const role = location.state?.role || "Frontend Developer";
  const experience = location.state?.experience || "Fresher";
  const questions = location.state?.questions || [];
  const answers = location.state?.answers || [];

  // Temporary score
  // Gemini evaluation will replace this.
  const evaluation = location.state?.evaluation || {};

  const overallScore = evaluation.overallScore || 0;
  const technicalScore = evaluation.technicalScore || 0;
  const communicationScore = evaluation.communicationScore || 0;
  const problemSolvingScore = evaluation.problemSolvingScore || 0;

  const strengths = evaluation.strengths || [];
  const improvements = evaluation.improvements || [];
  const feedback = evaluation.feedback || "";
  const questionFeedback = evaluation.questionFeedback || [];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link to="/dashboard" className="text-2xl font-bold">
            Interview<span className="text-violet-500">Ace</span>
            <span className="text-slate-400"> AI</span>
          </Link>

          <Link
            to="/dashboard"
            className="text-slate-400 hover:text-white transition"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-violet-500/10 flex items-center justify-center">
            <FiAward className="text-violet-400 text-3xl" />
          </div>

          <p className="text-violet-400 font-medium mt-5">
            Interview Completed
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Your Interview Results
          </h1>

          <p className="text-slate-400 mt-3">
            {role} • {experience}
          </p>
        </div>

        {/* Score */}
        <div className="mt-10 max-w-md mx-auto">
          <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8 text-center">
            <p className="text-slate-400">Overall Score</p>

            <div className="text-6xl font-bold mt-3 text-violet-400">
              {overallScore}
              <span className="text-2xl text-slate-500">/100</span>
            </div>

            <p className="text-slate-500 mt-3">AI evaluation coming next</p>
          </div>
        </div>

        {/* Score Categories */}
        <div className="grid md:grid-cols-3 gap-5 mt-8">
          <ScoreCard
            icon={<FiCode />}
            title="Technical Knowledge"
            score={technicalScore}
          />

          <ScoreCard
            icon={<FiMessageCircle />}
            title="Communication"
            score={communicationScore}
          />

          <ScoreCard
            icon={<FiTrendingUp />}
            title="Problem Solving"
            score={problemSolvingScore}
          />
        </div>

        {/* Strengths + Improvements */}

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {/* Strengths */}
          <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FiCheckCircle className="text-green-400" />
              Strengths
            </h2>

            <div className="mt-5 space-y-3">
              {strengths.length > 0 ? (
                strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <FiCheckCircle className="text-green-400 mt-1 shrink-0" />

                    <p>{strength}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">No strengths available yet.</p>
              )}
            </div>
          </div>

          {/* Areas to Improve */}
          <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FiTrendingUp className="text-orange-400" />
              Areas to Improve
            </h2>

            <div className="mt-5 space-y-3">
              {improvements.length > 0 ? (
                improvements.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <FiTrendingUp className="text-orange-400 mt-1 shrink-0" />

                    <p>{item}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">No improvements available yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Answers */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Your Answers</h2>

          <div className="space-y-5">
            {questions.map((question, index) => {
              const answer = answers[index]?.answer || "No answer";

              return (
                <div
                  key={index}
                  className="border border-white/10 bg-white/[0.03] rounded-xl p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-violet-500/10 text-violet-400 flex items-center justify-center font-semibold">
                      {index + 1}
                    </div>

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">
                        {question.question}
                      </h3>

                      <div className="mt-5">
                        <p className="text-sm text-slate-500 mb-2">
                          Your Answer
                        </p>

                        <p className="text-slate-300 leading-relaxed">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
          <Link
            to="/create-interview"
            className="px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 transition font-semibold flex items-center justify-center gap-2"
          >
            Take Another Interview
            <FiArrowRight />
          </Link>

          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-lg border border-slate-700 hover:bg-white/5 transition font-semibold text-center"
          >
            Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}

function ScoreCard({ icon, title, score }) {
  return (
    <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div className="w-11 h-11 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 text-xl">
          {icon}
        </div>

        <span className="text-2xl font-bold">{score}</span>
      </div>

      <p className="text-slate-400 mt-5">{title}</p>
    </div>
  );
}

export default InterviewResult;
