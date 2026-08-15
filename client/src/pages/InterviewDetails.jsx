import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiTrendingUp,
  FiBarChart2,
  FiMessageCircle,
} from "react-icons/fi";

function InterviewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/ai/interviews/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setInterview(response.data.interview);
      } catch (error) {
        console.error(
          "Failed to fetch interview:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInterview();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#060816] text-white flex items-center justify-center">
        <p className="text-slate-400">
          Loading interview...
        </p>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="min-h-screen bg-[#060816] text-white flex flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">
          Interview not found
        </h1>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-5 px-5 py-3 rounded-lg bg-violet-600 hover:bg-violet-700"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060816] text-white">

      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5">

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition"
          >
            <FiArrowLeft />
            Back to Dashboard
          </button>

          <div className="mt-6">
            <p className="text-violet-400 font-medium">
              Interview Result
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              {interview.role}
            </h1>

            <p className="text-slate-400 mt-2">
              {interview.experience} •{" "}
              {new Date(
                interview.createdAt
              ).toLocaleDateString()}
            </p>
          </div>

        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Overall Score */}
        <div className="border border-violet-500/20 bg-violet-500/5 rounded-2xl p-8 text-center">

          <p className="text-slate-400">
            Overall Score
          </p>

          <p className="text-6xl font-bold text-violet-400 mt-3">
            {interview.overallScore}
            <span className="text-2xl text-slate-500">
              /100
            </span>
          </p>

        </div>

        {/* Score Cards */}
        <div className="grid md:grid-cols-3 gap-5 mt-6">

          <ScoreCard
            icon={<FiBarChart2 />}
            title="Technical"
            score={interview.technicalScore}
          />

          <ScoreCard
            icon={<FiMessageCircle />}
            title="Communication"
            score={interview.communicationScore}
          />

          <ScoreCard
            icon={<FiTrendingUp />}
            title="Problem Solving"
            score={interview.problemSolvingScore}
          />

        </div>

        {/* Strengths + Improvements */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">

            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FiCheckCircle className="text-green-400" />
              Strengths
            </h2>

            <div className="mt-5 space-y-3">

              {interview.strengths?.map(
                (strength, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <FiCheckCircle className="text-green-400 mt-1 shrink-0" />

                    <p>{strength}</p>
                  </div>
                )
              )}

            </div>

          </div>

          <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">

            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FiTrendingUp className="text-orange-400" />
              Areas to Improve
            </h2>

            <div className="mt-5 space-y-3">

              {interview.improvements?.map(
                (item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <FiTrendingUp className="text-orange-400 mt-1 shrink-0" />

                    <p>{item}</p>
                  </div>
                )
              )}

            </div>

          </div>

        </div>

        {/* AI Feedback */}
        <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6 mt-8">

          <h2 className="text-xl font-semibold">
            AI Feedback
          </h2>

          <p className="text-slate-300 leading-relaxed mt-4">
            {interview.feedback}
          </p>

        </div>

        {/* Question Feedback */}
        <div className="mt-8">

          <h2 className="text-2xl font-bold">
            Question-wise Feedback
          </h2>

          <div className="space-y-5 mt-5">

            {interview.questionFeedback?.map(
              (item, index) => (
                <div
                  key={index}
                  className="border border-white/10 bg-white/[0.03] rounded-xl p-6"
                >

                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">

                    <div className="flex-1">

                      <p className="text-sm text-violet-400">
                        Question {index + 1}
                      </p>

                      <h3 className="text-lg font-semibold mt-2">
                        {item.question}
                      </h3>

                      <p className="text-slate-400 mt-4 leading-relaxed">
                        {item.feedback}
                      </p>

                    </div>

                    <div className="shrink-0 text-center">

                      <p className="text-3xl font-bold text-violet-400">
                        {item.score}
                      </p>

                      <p className="text-xs text-slate-500">
                        /100
                      </p>

                    </div>

                  </div>

                </div>
              )
            )}

          </div>

        </div>

      </main>
    </div>
  );
}

function ScoreCard({ icon, title, score }) {
  return (
    <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">

      <div className="flex items-center gap-3 text-violet-400">
        <span className="text-xl">
          {icon}
        </span>

        <span className="text-slate-300">
          {title}
        </span>
      </div>

      <p className="text-3xl font-bold mt-5">
        {score}
        <span className="text-sm text-slate-500">
          /100
        </span>
      </p>

    </div>
  );
}

export default InterviewDetails;