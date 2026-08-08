import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      const { token, user } = response.data;

      // Save JWT token
      localStorage.setItem("token", token);

      // Save user information
      localStorage.setItem("user", JSON.stringify(user));

      toast.success("Login successful!");

      navigate("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        {/* Logo */}
        <Link
          to="/"
          className="block text-center text-3xl font-bold mb-8"
        >
          Interview<span className="text-violet-500">Ace</span>
          <span className="text-slate-400"> AI</span>
        </Link>

        {/* Login Card */}
        <div className="border border-white/10 bg-white/[0.03] rounded-2xl p-8">

          <h1 className="text-2xl font-bold text-center">
            Welcome Back
          </h1>

          <p className="text-slate-400 text-center mt-2 mb-8">
            Login to continue your interview preparation
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                {...register("email", {
                  required: "Email is required",
                })}
                className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 outline-none focus:border-violet-500 transition"
              />

              {errors.email && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                })}
                className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-700 outline-none focus:border-violet-500 transition"
              />

              {errors.password && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Login button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 transition font-semibold"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-center text-slate-400 mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-violet-400 hover:text-violet-300"
            >
              Create Account
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;