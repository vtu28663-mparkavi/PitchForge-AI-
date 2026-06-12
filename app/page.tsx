export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-[700px] p-10 rounded-xl shadow-lg border text-center">

        <h1 className="text-5xl font-bold text-purple-700 mb-4">
          PitchForge AI
        </h1>

        <p className="text-xl text-gray-600 mb-6">
          AI-Powered Pitch Deck Generator
        </p>

        <p className="text-gray-500 mb-8">
          Turn your startup ideas into professional investor-ready
          presentations within minutes.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="/register"
            className="bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            Get Started
          </a>

          <a
            href="/login"
            className="border border-purple-700 text-purple-700 px-6 py-3 rounded-lg"
          >
            Login
          </a>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-10">
          <div className="border p-4 rounded-lg">
            AI Generated Slides
          </div>

          <div className="border p-4 rounded-lg">
            Download PPT
          </div>

          <div className="border p-4 rounded-lg">
            Business Insights
          </div>
        </div>

      </div>
    </main>
  );
}
