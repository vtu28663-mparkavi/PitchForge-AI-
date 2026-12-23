"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Dashboard() {
  const [projects, setProjects] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) {
        window.location.replace("/login");
        return;
      }

      const { data, error } = await supabase
        .from("projects")
        .select("startup_name")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!active) return;
      if (error) {
        console.error("Error fetching projects:", error);
      } else {
        setProjects((data ?? []).map((item) => item.startup_name));
      }
      setLoading(false);
    };

    void loadDashboard();
    return () => { active = false; };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }
    window.location.assign("/login");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-purple-800 text-white p-6 flex flex-col shadow-xl">
        <h1 className="text-3xl font-bold mb-8">🚀 PitchForge AI</h1>
        <nav className="space-y-3 flex-1">
          <Link href="/dashboard" className="bg-purple-700 rounded-lg px-4 py-3 block hover:bg-purple-600">🏠 Dashboard</Link>
          <Link href="/create-deck" className="px-4 py-3 block hover:bg-purple-700 rounded-lg">✨ Create Pitch Deck</Link>
          <Link href="/settings" className="px-4 py-3 block hover:bg-purple-700 rounded-lg">⚙️ Settings</Link>
        </nav>
        <button onClick={handleLogout} className="bg-white text-purple-800 py-3 rounded-lg font-semibold hover:bg-gray-200">🚪 Logout</button>
      </aside>

      <section className="flex-1 p-5 md:p-10">
        <div className="bg-gradient-to-r from-purple-700 to-purple-500 text-white rounded-2xl p-8 shadow-lg mb-8">
          <h1 className="text-4xl font-bold mb-3">Welcome Back 👋</h1>
          <p className="text-lg text-purple-100">Transform your startup ideas into investor-ready AI powered pitch decks.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-700">
            <h2 className="text-gray-700 text-lg">Total Projects</h2>
            <p className="text-4xl font-bold text-purple-700 mt-2">{projects.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <h2 className="text-gray-700 text-lg">AI Pitch Decks</h2>
            <p className="text-4xl font-bold text-green-600 mt-2">{projects.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <h2 className="text-gray-700 text-lg">Investor Memos</h2>
            <p className="text-4xl font-bold text-blue-600 mt-2">{projects.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-10">
          <h2 className="text-2xl font-bold mb-3 text-gray-900">⚡ Quick Actions</h2>
          <p className="text-gray-600 mb-6">Start creating a new startup pitch deck using AI.</p>
          <Link href="/create-deck" className="inline-block bg-purple-700 hover:bg-purple-800 text-white px-7 py-3 rounded-xl font-semibold">🚀 Create New Pitch Deck</Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-5 text-gray-900">📂 Recent Projects</h2>
          {loading ? (
            <p className="text-gray-600">Loading your projects...</p>
          ) : projects.length === 0 ? (
            <div className="border-2 border-dashed rounded-xl p-10 text-center text-gray-600">
              <div className="text-5xl mb-3">🚀</div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">No Projects Yet</h3>
              <p>Create your first AI-powered pitch deck and it will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {projects.map((project, index) => (
                <div key={index} className="bg-purple-50 border border-purple-200 rounded-xl p-5 hover:shadow-lg transition">
                  <h3 className="font-bold text-lg text-purple-800 mb-2">🚀 {project}</h3>
                  <p className="text-gray-600">AI generated startup pitch deck ready for investors.</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
