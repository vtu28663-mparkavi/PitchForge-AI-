export default function Register() {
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
          className="w-full border rounded-lg p-3 mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-lg p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-lg p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full border rounded-lg p-3 mb-6"
        />

        <button className="w-full bg-purple-700 text-white py-3 rounded-lg hover:bg-purple-800">
          Register
        </button>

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