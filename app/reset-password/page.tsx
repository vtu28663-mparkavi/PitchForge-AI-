"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecoveryMode(true);
    });
    if (typeof window !== "undefined" && window.location.hash.includes("type=recovery")) {
      setRecoveryMode(true);
    }
    return () => subscription.unsubscribe();
  }, []);

  const sendResetLink = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setMessage(error ? error.message : "If an account exists for this email, a password reset link has been sent.");
    setLoading(false);
  };

  const updatePassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setMessage(error ? error.message : "Password updated successfully. You can now log in.");
    if (!error) setRecoveryMode(false);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-[430px] p-8 sm:p-10 rounded-xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-purple-700 text-center mb-2">Reset Password</h1>
        <p className="text-gray-600 text-center mb-8">Recover access to your PitchForge AI account.</p>
        <form onSubmit={recoveryMode ? updatePassword : sendResetLink}>
          {recoveryMode ? (
            <>
              <label htmlFor="newPassword" className="block mb-2 font-medium text-gray-800">New Password</label>
              <input id="newPassword" type="password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter a new password" className="w-full border border-gray-300 rounded-lg p-3 mb-5 text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
            </>
          ) : (
            <>
              <label htmlFor="email" className="block mb-2 font-medium text-gray-800">Email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your account email" className="w-full border border-gray-300 rounded-lg p-3 mb-5 text-gray-900 placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600" />
            </>
          )}
          <button disabled={loading} type="submit" className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800 disabled:opacity-60">
            {loading ? "Please wait..." : recoveryMode ? "Update Password" : "Send Reset Link"}
          </button>
        </form>
        {message && <p role="status" className="text-center text-sm text-gray-700 mt-4">{message}</p>}
        <p className="text-center mt-6"><a href="/login" className="text-purple-700 font-semibold hover:underline">Back to Login</a></p>
      </div>
    </main>
  );
}
