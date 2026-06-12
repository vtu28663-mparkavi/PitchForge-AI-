import Link from "next/link";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-100 flex">
      <aside className="w-64 bg-purple-700 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">
          PitchForge AI
        </h1>

        <ul className="space-y-4">
          <li>Dashboard</li>
          <li>My Decks</li>
          <li>Create Deck</li>
          <li>Settings</li>
        </ul>
      </aside>

      <section className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-4">
          Welcome Back 👋
        </h1>

        <p className="text-gray-600 mb-8">
          Manage and generate pitch decks using AI.
        </p>

        <Link
          href="/create-deck"
          className="inline-block bg-purple-700 text-white px-6 py-3 rounded-lg"
        >
          Create New Deck
        </Link>

        <div className="mt-10 grid grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Deck 1</h2>
            <p className="text-gray-500">
              Startup Funding Pitch
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Deck 2</h2>
            <p className="text-gray-500">
              Business Proposal
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold">Deck 3</h2>
            <p className="text-gray-500">
              Investor Presentation
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}