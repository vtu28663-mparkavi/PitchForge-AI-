"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [projects, setProjects] = useState<string[]>([]);

  useEffect(() => {
    const savedProjects = JSON.parse(
      localStorage.getItem("recentProjects") || "[]"
    );

    setProjects(savedProjects);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-purple-700 text-white p-6 flex flex-col">

        <h1 className="text-3xl font-bold mb-10">
          PitchForge AI
        </h1>

        <nav className="space-y-5 flex-1">

          <Link href="/dashboard" className="block hover:text-purple-200">
            🏠 Dashboard
          </Link>

          <Link href="/create-deck" className="block hover:text-purple-200">
            🚀 Create Pitch Deck
          </Link>

          <Link href="/settings" className="block hover:text-purple-200">
            ⚙️ Settings
          </Link>

        </nav>

        <Link
          href="/"
          className="bg-white text-purple-700 px-4 py-2 rounded-lg text-center font-semibold hover:bg-gray-100"
        >
          Logout
        </Link>

      </aside>


      {/* Main Content */}
      <section className="flex-1 p-10">

        <h1 className="text-4xl font-bold mb-3">
          Welcome Back 👋
        </h1>

        <p className="text-gray-600 mb-8">
          Create investor-ready startup pitch decks using AI.
        </p>


        {/* Create New Deck Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-10">

          <h2 className="text-2xl font-bold mb-3">
            Start a New Pitch Deck
          </h2>

          <p className="text-gray-600 mb-6">
            Enter your startup idea and generate an AI-powered investor pitch deck.
          </p>

          <Link
            href="/create-deck"
            className="inline-block bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-lg"
          >
            🚀 Create New Pitch Deck
          </Link>

        </div>


        {/* Recent Projects */}
        <div className="bg-white rounded-xl shadow-lg p-8">

          <h2 className="text-2xl font-bold mb-4">
            Recent Projects
          </h2>

          {projects.length === 0 ? (
            <div className="border rounded-lg p-8 text-center text-gray-500">
              No pitch decks created yet.
              <br />
              Your startup projects will appear here.
            </div>
          ) : (
            <div className="space-y-3">

              {projects.map((project, index) => (
                <div
                  key={index}
                  className="border p-4 rounded-lg hover:bg-purple-50 cursor-pointer"
                >
                  🚀 {project}
                </div>
              ))}

            </div>
          )}

        </div>

      </section>

    </main>
  );
}