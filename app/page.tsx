import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">
          Learning Streak Tracker
        </h1>

        <p className="mb-6">
          Track your daily learning progress
        </p>

        <Link href="/dashboard">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}