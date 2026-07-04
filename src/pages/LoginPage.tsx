import { useState } from "react";
import { motion } from "motion/react";
import { LogIn, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", { email, password });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-10">
          <h1 className="text-xl font-sans font-semibold tracking-wide text-white mb-1">Black</h1>
          <p className="text-xs font-sans text-[#6F6F6F]">Autonomous AI Operations</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 bg-[#0D0D0D] border border-white/5 rounded-2xl space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-sans text-[#A0A0A0]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="operator@black.io"
              required
              className="w-full px-3 py-2.5 bg-[#131313] border border-white/5 rounded-xl text-xs font-sans text-white placeholder-[#6F6F6F] focus:outline-none focus:border-white/10"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-sans text-[#A0A0A0]">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-3 py-2.5 pr-10 bg-[#131313] border border-white/5 rounded-xl text-xs font-sans text-white placeholder-[#6F6F6F] focus:outline-none focus:border-white/10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F6F6F] hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#131313] hover:bg-[#181818] border border-white/5 hover:border-white/10 rounded-xl text-xs font-sans font-medium text-white flex items-center justify-center gap-2 transition-all"
          >
            <LogIn size={14} />
            {submitted ? "Authenticated (mock)" : "Sign in"}
          </button>

          {submitted && (
            <p className="text-[10px] font-sans text-emerald-400 text-center">Mock login successful. Credentials logged to console.</p>
          )}
        </form>

        <p className="text-[10px] font-sans text-[#6F6F6F] text-center mt-6">
          Mock authentication — no real auth logic yet
        </p>
      </motion.div>
    </div>
  );
}
