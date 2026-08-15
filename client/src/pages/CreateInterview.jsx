import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiCode,
  FiLayers,
  FiDatabase,
  FiCpu,
  FiZap,
} from "react-icons/fi";
import axios from "axios";

const roles = [
  {
    name: "Frontend Developer",
    icon: <FiCode />,
    description: "HTML, CSS, JavaScript, React",
  },
  {
    name: "React Developer",
    icon: <FiLayers />,
    description: "React, Hooks, Components, State",
  },
  {
    name: "Full Stack Developer",
    icon: <FiDatabase />,
    description: "Frontend, Backend, APIs, Database",
  },
  {
    name: "Java Developer",
    icon: <FiCpu />,
    description: "Java, OOP, Spring, Backend",
  },
];

function CreateInterview() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("");
  const [experience, setExperience] = useState("Fresher");

  const handleStartInterview = async () => {
  if (!selectedRole) {
    alert("Please select an interview role");
    return;
  }

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/ai/generate-questions`,
      {
        role: selectedRole,
        experience,
      }
    );

    navigate("/interview", {
      state: {
        role: selectedRole,
        experience,
        questions: response.data.questions,
      },
    });
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
        "Failed to generate interview"
    );
  }
};

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <Link to="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-white">
            <FiArrowLeft />
            Dashboard
          </Link>

          <div className="text-2xl font-bold">
            Interview<span className="text-violet-500">Ace</span>
            <span className="text-slate-400"> AI</span>
          </div>

        </div>
      </nav>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-12">

        <div className="text-center mb-12">

          <p className="text-violet-400 font-medium">
            New Interview
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-2">
            Create Your Mock Interview
          </h1>

          <p className="text-slate-400 mt-3">
            Choose your role and experience level.
            AI will create your interview.
          </p>

        </div>

        {/* Role */}
        <section>

          <h2 className="text-xl font-semibold mb-5">
            1. Select your role
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            {roles.map((role) => (
              <button
                key={role.name}
                onClick={() => setSelectedRole(role.name)}
                className={`text-left p-6 rounded-xl border transition ${
                  selectedRole === role.name
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-white/10 bg-white/[0.03] hover:border-violet-500/50"
                }`}
              >

                <div className="flex items-start gap-4">

                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${
                      selectedRole === role.name
                        ? "bg-violet-500 text-white"
                        : "bg-violet-500/10 text-violet-400"
                    }`}
                  >
                    {role.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg">
                      {role.name}
                    </h3>

                    <p className="text-sm text-slate-400 mt-1">
                      {role.description}
                    </p>
                  </div>

                </div>

              </button>
            ))}

          </div>

        </section>

        {/* Experience */}
        <section className="mt-10">

          <h2 className="text-xl font-semibold mb-5">
            2. Experience level
          </h2>

          <div className="grid sm:grid-cols-3 gap-4">

            {["Fresher", "1-2 Years", "3+ Years"].map((level) => (

              <button
                key={level}
                onClick={() => setExperience(level)}
                className={`p-4 rounded-xl border font-medium transition ${
                  experience === level
                    ? "border-violet-500 bg-violet-500/10 text-violet-300"
                    : "border-white/10 bg-white/[0.03] hover:border-violet-500/50"
                }`}
              >
                {level}
              </button>

            ))}

          </div>

        </section>

        {/* Summary */}
        <div className="mt-10 p-6 rounded-xl border border-white/10 bg-white/[0.03]">

          <h3 className="font-semibold">
            Interview Summary
          </h3>

          <div className="mt-4 space-y-2 text-slate-400">

            <p>
              Role:{" "}
              <span className="text-white">
                {selectedRole || "Not selected"}
              </span>
            </p>

            <p>
              Experience:{" "}
              <span className="text-white">
                {experience}
              </span>
            </p>

            <p>
              Questions:{" "}
              <span className="text-white">
                5 AI-generated questions
              </span>
            </p>

          </div>

        </div>

        {/* Start */}
        <button
          onClick={handleStartInterview}
          className="w-full mt-6 py-4 rounded-xl bg-violet-600 hover:bg-violet-700 transition font-semibold text-lg flex items-center justify-center gap-2"
        >
          <FiZap />
          Generate AI Interview
        </button>

      </main>

    </div>
  );
}

export default CreateInterview;