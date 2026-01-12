import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [remember, setRemember] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const user = await login({ username: id, password });
      navigate(user.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (error: any) {
      setErr(error?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-950 to-black relative overflow-hidden">
      {/* Animated background particles */}
      <motion.div
        className="absolute top-0 right-0 h-full w-1/2 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Floating neon circles */}
        <div className="absolute w-6 h-6 bg-cyan-400 rounded-full opacity-50 animate-float1"></div>
        <div className="absolute top-1/4 left-1/3 w-10 h-10 bg-purple-500 rounded-full opacity-40 animate-float2"></div>
        <div className="absolute bottom-10 right-20 w-8 h-8 bg-pink-500 rounded-full opacity-40 animate-float3"></div>
      </motion.div>

      {/* Left panel: brief app descriptions */}
      <motion.div
        className="absolute top-0 left-0 h-full w-1/2 z-10 flex items-center justify-center"
        initial={{ x: "-50%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      >
        <div className="p-12 w-4/5">
          <h1 className="text-5xl font-bold text-white mb-4">AI ToolHub</h1>
          <p className="text-gray-300 mb-6 text-lg">
            Discover, review and manage AI tools all in one place. Get insights,
            track ratings, and collaborate with your team.
          </p>

          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 mt-2" />
              <span>Curated AI tools across multiple categories</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-purple-400 mt-2" />
              <span>Reviews and rating moderation by admins</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-pink-400 mt-2" />
              <span>Easy tool management for admins and teams</span>
            </li>
          </ul>

          <p className="mt-8 text-gray-400">
            Join now to start contributing reviews or manage tools as an admin.
          </p>
        </div>
      </motion.div>

      {/* Right panel: auth form */}
      <motion.div
        className="absolute top-0 right-0 h-full w-1/2 z-10 flex items-center justify-center"
        initial={{ x: "50%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      >
        <motion.div
          className="bg-gray-800/85 backdrop-blur-lg border border-gray-700/50 rounded-3xl p-12 w-4/5 h-5/6 shadow-2xl flex flex-col justify-between"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Middle: Heading + Form */}
          <motion.div
            className="flex flex-col flex-1 justify-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-4xl font-semibold text-white mb-2">Welcome</h2>
            <p className="text-gray-300 mb-6">
              Sign in to your AI dashboard to manage tools and insights.
            </p>

            <form onSubmit={submit} className="space-y-5">
              {/* Username */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <label className="text-gray-300 text-sm">Username</label>
                <input
                  type="text"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="Enter your username"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
                />
              </motion.div>

              {/* Password */}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <label className="text-gray-300 text-sm">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                />
              </motion.div>

              {/* Remember me / forgot password */}
              <motion.div
                className="flex items-center justify-between text-sm text-gray-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={() => setRemember(!remember)}
                    className="accent-purple-500"
                  />
                  Remember me
                </label>
                <a href="/forgot" className="hover:text-purple-400 transition">
                  Forgot password?
                </a>
              </motion.div>

              {/* Error */}
              {err && (
                <motion.div
                  className="text-red-500 text-sm animate-fadeIn"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  {err}
                </motion.div>
              )}

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-white font-medium rounded-xl shadow-lg hover:scale-105 active:scale-100 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {loading ? "Signing in..." : "Sign in"}
              </motion.button>
            </form>
          </motion.div>

          {/* Bottom: Signup link */}
          <motion.p
            className="mt-6 text-gray-400 text-xs text-left"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-cyan-400 hover:text-cyan-300 underline"
            >
              Sign up
            </a>
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Floating animations for right side */}
      <style>{`
        @keyframes float1 {0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
        @keyframes float2 {0%,100%{transform:translateY(0)}50%{transform:translateY(-15px)}}
        @keyframes float3 {0%,100%{transform:translateY(0)}50%{transform:translateY(-25px)}}
        .animate-float1 {animation: float1 4s ease-in-out infinite;}
        .animate-float2 {animation: float2 5s ease-in-out infinite;}
        .animate-float3 {animation: float3 6s ease-in-out infinite;}
      `}</style>
    </div>
  );
};

export default Login;
