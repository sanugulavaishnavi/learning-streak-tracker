"use client";

import { useEffect, useState } from "react";
import StudyButton from "../../components/StudyButton";
import { calculateStats } from "../../lib/streakLogic";

export default function Dashboard() {
  const [stats, setStats] = useState({
    currentStreak: 0,
    totalDays: 0,
    lastStudied: "Not yet"
  });

  useEffect(() => {
    const stored = localStorage.getItem("studyDates");
    const dates = stored ? JSON.parse(stored) : [];

    const result = calculateStats(dates);
    setStats(result);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-[400px] text-center">
        
        <h1 className="text-2xl font-bold mb-4">
          Daily Learning Streak Tracker
        </h1>

        <p className="text-gray-600 mb-6">
          Keep your study streak alive!
        </p>

        <div className="space-y-2 mb-6">
          <p>Current Streak: {stats.currentStreak} days</p>
          <p>Total Study Days: {stats.totalDays}</p>
          <p>Last Studied: {stats.lastStudied}</p>
        </div>

        <StudyButton />
        <div className="mt-4">
  <a
    href="/history"
    className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
  >
    View Study History
  </a>
</div>

      </div>
    </div>
  );
}