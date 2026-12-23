"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage("");
    setSuccess(false);

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { data: { full_name: name.trim() } },
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (data.session) {
        window.location.assign("/dashboard");
        return;
      }

      setSuccess(true);
      setMessage("Account created. Check your email to confirm your account, then log in.");
    } catch {
      setMessage("Unable to create your account. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full border border-gray-300 rounded-lg p-3 mb-4 text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600";

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-[460px] p-8 sm:p-10 rounded-xl shadow-lg border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-700">PitchForge AI</h1>
          <p className="text-gray-600 mt-2">Create your account</p>
        </div>

        <form onSubmit={handleRegister}>
          <label htmlFor="name" className="block mb-2 font-medium text-gray-800">Full Name</label>
          <input id="name" type="text" autoComplete="name" required placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />

          <label htmlFor="email" className="block mb-2 font-medium text-gray-800">Email</label>
          <input id="email" type="email" autoComplete="email" required placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />

          <label htmlFor="password" className="block mb-2 font-medium text-gray-800">Password</label>
          <input id="password" type="password" autoComplete="new-password" minLength={6} required placeholder="Create a password (6+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />

          <label htmlFor="confirmPassword" className="block mb-2 font-medium text-gray-800">Confirm Password</label>
          <input id="confirmPassword" type="password" autoComplete="new-password" minLength={6} required placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg p-3 mb-6 text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600" />

          <button type="submit" disabled={loading} className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? "Creating account..." : "Register"}
          </button>

          {message && <p role="status" className={`text-center mt-4 text-sm ${success ? "text-green-700" : "text-red-600"}`}>{message}</p>}
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-purple-700 font-semibold hover:underline">Login</a>
        </p>
      </div>
    </main>
  );
}
