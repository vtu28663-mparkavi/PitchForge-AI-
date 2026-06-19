"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {

    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        },
      },
    });


    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Account created successfully! Go to Login.");
    }
  };


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-[400px] p-8 rounded-xl shadow-lg border">

        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-purple-700">
            PitchForge AI
          </h1>

          <p className="text-gray-600 mt-2">
            Create your account
          </p>

        </div>


        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />


        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full border rounded-lg p-3 mb-6"
        />


        <button
          onClick={handleRegister}
          className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800"
        >
          Register
        </button>


        <p className="text-center text-red-600 mt-3">
          {message}
        </p>


        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-purple-700 font-semibold">
            Login
          </a>
        </p>

      </div>

    </main>
  );
}