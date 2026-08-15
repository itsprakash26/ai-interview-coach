import { Link, useNavigate } from "react-router-dom";
import { FiLogOut, FiPlus, FiClock, FiBarChart2, FiUser } from "react-icons/fi";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/ai/my-interviews`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setInterviews(response.data.interviews || []);
      } catch (error) {
        console.error("Failed to fetch interviews:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  const navigate = useNavigate();

  const totalInterviews = interviews.length;

  const averageScore =
    totalInterviews > 0
      ? Math.round(
          interviews.reduce(
            (sum, interview) => sum + interview.overallScore,
            0,
          ) / totalInterviews,
        )
      : "--";

  const lastInterview =
    totalInterviews > 0
      ? new Date(interviews[0].createdAt).toLocaleDateString()
      : "Not yet";

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            Interview<span className="text-violet-500">Ace</span>
            <span className="text-slate-400"> AI</span>
          </Link>

          <div className="flex items-center gap-5">
            <div className="hidden sm:flex items-center gap-2 text-slate-300">
              <FiUser />
              <span>{user?.name || "User"}</span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <p className="text-violet-400 font-medium">Dashboard</p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Welcome back, {user?.name || "User"} 👋
          </h1>

          <p className="text-slate-400 mt-3">
            Ready to improve your interview skills?
          </p>
        </div>
        {/* Start Interview */}
        <div className="rounded-2xl border  border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-blue-500/10 p-8 md:p-10">
          <div className="max-w-2xl">
            <div className="w-14 h-14 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 text-2xl">
              <FiPlus />
            </div>

            <h2 className="text-2xl font-bold mt-6">Start a New Interview</h2>

            <p className="text-slate-400 mt-3 leading-relaxed">
              Choose your desired role and let AI generate realistic interview
              questions tailored to your career goals.
            </p>

            <Link
              to="/create-interview"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-lg bg-violet-600 hover:bg-violet-700 transition font-semibold"
            >
              Create Interview
              <FiPlus />
            </Link>
          </div>
        </div>
        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-5 mt-8">
          <StatCard
            icon={<FiClock />}
            title="Interviews"
            value={totalInterviews}
          />

          <StatCard
            icon={<FiBarChart2 />}
            title="Average Score"
            value={averageScore === "--" ? "--" : `${averageScore}/100`}
          />

          <StatCard
            icon={<FiClock />}
            title="Last Interview"
            value={lastInterview}
          />
        </div>
        {/* Recent Interviews */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold">Recent Interviews</h2>

          {loading ? (
            <p className="text-slate-400 mt-5">Loading interviews...</p>
          ) : interviews.length === 0 ? (
            <p className="text-slate-400 mt-5">No interviews completed yet.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {interviews.map((interview) => (
                <div
                  key={interview._id}
                  onClick={() => navigate(`/interview/${interview._id}`)}
                  className="border border-white/10 bg-white/[0.03] rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 cursor-pointer hover:border-violet-500/50 hover:bg-white/[0.05] transition"
                >
                  <div>
                    <h3 className="text-lg font-semibold">{interview.role}</h3>

                    <p className="text-sm text-slate-400 mt-1">
                      {interview.experience}
                    </p>

                    <p className="text-xs text-slate-500 mt-2">
                      {new Date(interview.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="text-left md:text-right">
                    <p className="text-3xl font-bold text-violet-400">
                      {interview.overallScore}
                      <span className="text-sm text-slate-500">/100</span>
                    </p>

                    <p className="text-sm text-slate-400">Overall Score</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, title, value }) {
  return (
    <div className="border border-white/10 bg-white/[0.03] rounded-xl p-6">
      <div className="flex items-center justify-between">
        <div className="w-11 h-11 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-400 text-xl">
          {icon}
        </div>

        <span className="text-2xl font-bold">{value}</span>
      </div>

      <p className="text-slate-400 mt-5">{title}</p>
    </div>
  );
}

export default Dashboard;
