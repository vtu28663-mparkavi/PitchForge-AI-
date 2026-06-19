"use client";

import { supabase } from "@/lib/supabase";

export default function Settings() {

  const handleLogout = async () => {

    await supabase.auth.signOut();

    window.location.href = "/login";
  };


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-[400px] p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-purple-700 text-center mb-6">
          Settings
        </h1>


        <div className="border rounded-lg p-4 mb-6">

          <h2 className="font-semibold text-lg">
            User Profile
          </h2>

          <p className="text-gray-600">
            PitchForge AI User
          </p>

        </div>


        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>

      </div>

    </main>
  );
}