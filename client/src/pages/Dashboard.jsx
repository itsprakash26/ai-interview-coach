import { Link, useNavigate } from "react-router-dom";
import {
  FiLogOut,
  FiPlus,
  FiClock,
  FiBarChart2,
  FiUser,
} from "react-icons/fi";

function Dashboard() {
  const navigate = useNavigate();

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

          <p className="text-violet-400 font-medium">
            Dashboard
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Welcome back, {user?.name || "User"} 👋
          </h1>

          <p className="text-slate-400 mt-3">
            Ready to improve your interview skills?
          </p>

        </div>

        {/* Start Interview */}
        <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-blue-500/10 p-8 md:p-10">

          <div className="max-w-2xl">

            <div className="w-14 h-14 rounded-xl bg-violet-500/20 flex items-center justify-center text-violet-400 text-2xl">
              <FiPlus />
            </div>

            <h2 className="text-2xl font-bold mt-6">
              Start a New Interview
            </h2>

            <p className="text-slate-400 mt-3 leading-relaxed">
              Choose your desired role and let AI generate realistic
              interview questions tailored to your career goals.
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
            value="0"
          />

          <StatCard
            icon={<FiBarChart2 />}
            title="Average Score"
            value="--"
          />

          <StatCard
            icon={<FiClock />}
            title="Last Interview"
            value="Not yet"
          />

        </div>

        {/* Recent Interviews */}
        <section className="mt-12">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-xl font-semibold">
              Recent Interviews
            </h2>

          </div>

          <div className="border border-white/10 rounded-xl p-10 text-center bg-white/[0.02]">

            <p className="text-slate-400">
              You haven't completed any interviews yet.
            </p>

            <Link
              to="/create-interview"
              className="inline-block mt-4 text-violet-400 hover:text-violet-300"
            >
              Start your first interview →
            </Link>

          </div>

        </section>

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

        <span className="text-2xl font-bold">
          {value}
        </span>

      </div>

      <p className="text-slate-400 mt-5">
        {title}
      </p>

    </div>
  );
}

export default Dashboard;