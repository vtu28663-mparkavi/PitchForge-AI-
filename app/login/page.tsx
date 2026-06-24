"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });


    if (error) {

      setMessage(error.message);

    } else {

      setMessage("Login successful!");

localStorage.setItem("isLoggedIn", "true");

window.location.href = "/dashboard";

    }

  };


  return (

    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-[380px] p-8 rounded-xl shadow-lg border">


        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-purple-700">
            PitchForge AI
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome back!
          </p>

        </div>


        <div className="mb-4">

          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
           className="w-full border rounded-lg p-3 text-black placeholder-gray-500 bg-white"
          />

        </div>


        <div className="mb-2">

          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
           className="w-full border rounded-lg p-3 text-black placeholder-gray-500 bg-white"
          />

        </div>


        <div className="text-right mb-6">

          <a
            href="#"
            className="text-purple-600 text-sm"
          >
            Forgot Password?
          </a>

        </div>


        <button
          onClick={handleLogin}
          className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800"
        >
          Login
        </button>


        {message && (
          <p className="text-center text-red-600 mt-3">
            {message}
          </p>
        )}


        <p className="text-center mt-6 text-gray-600">

          Don't have an account?{" "}

          <a
            href="/register"
            className="text-purple-700 font-semibold"
          >
            Sign up
          </a>

        </p>


      </div>

    </main>

  );

}