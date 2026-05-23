import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    console.log({ email, password });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-[#f7f3ec] font-serif px-4">

      <div className="w-full max-w-md bg-white border border-[#e8e0d8] rounded-2xl p-8 shadow-lg">

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-[#2f2924] text-center">
          Welcome Back
        </h2>

        <p className="text-sm text-[#6a5f55] text-center mt-2">
          Login to your PC Builder account
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          {/* EMAIL */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-[#7a6e63]" size={18} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#e8e0d8] rounded-lg pl-10 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-[#7a6e63]" size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#e8e0d8] rounded-lg pl-10 py-3 text-sm focus:outline-none focus:border-[#d6b77a]"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-[#2f2924] text-white py-3 rounded-lg text-sm hover:bg-black transition"
          >
            Login
          </button>

        </form>

        {/* LINKS */}
        <div className="mt-6 text-center text-xs text-[#6a5f55] space-y-2">

          <p>
            Don’t have an account?{" "}
            <Link to="/register" className="text-[#2f2924] font-medium">
              Register
            </Link>
          </p>

          <p className="hover:text-black cursor-pointer">
            Forgot password?
          </p>

        </div>

      </div>

    </section>
  );
}