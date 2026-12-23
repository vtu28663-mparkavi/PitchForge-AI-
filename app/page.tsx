"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const router = useRouter();

  const goTo = async (destination: "/register" | "/login") => {
    const { data: { session } } = await supabase.auth.getSession();
    router.push(session ? "/dashboard" : destination);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100">
      <section className="max-w-6xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1">
          <h1 className="text-6xl font-bold text-purple-700 mb-4">PitchForge AI</h1>
          <h2 className="text-2xl text-gray-700 mb-6">AI-Powered Startup Pitch Deck Generator</h2>
          <p className="text-gray-600 text-lg mb-8">
            Transform your startup ideas into professional investor-ready
            pitch decks, business insights, and presentations within minutes.
          </p>
          <div className="flex gap-4">
            <button onClick={() => goTo("/register")} className="bg-purple-700 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
              Get Started
            </button>
            <button onClick={() => goTo("/login")} className="border-2 border-purple-700 text-purple-700 hover:bg-purple-100 px-8 py-3 rounded-lg font-semibold">
              Login
            </button>
          </div>
        </div>
        <div className="flex-1">
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200" alt="AI Startup Team" className="rounded-2xl shadow-2xl w-full" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-8 pb-16">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose PitchForge AI?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-lg border hover:scale-105 transition">
            <div className="text-5xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">AI Pitch Deck Creation</h3>
            <p className="text-gray-600">Generate startup pitch decks instantly from a simple business idea using AI-powered content generation.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border hover:scale-105 transition">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Business Insights</h3>
            <p className="text-gray-600">Get market analysis, revenue forecasts, target audience insights, and investor-focused recommendations.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg border hover:scale-105 transition">
            <div className="text-5xl mb-4">📥</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Export Ready PPT</h3>
            <p className="text-gray-600">Download professionally formatted PowerPoint presentations ready for investors, competitions, and startup events.</p>
          </div>
        </div>
      </section>

      <footer className="text-center py-6 text-gray-500">© 2026 PitchForge AI • Empowering Startup Founders</footer>
    </main>
  );
}
