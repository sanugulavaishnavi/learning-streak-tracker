"use client";

import { useEffect, useState } from "react";

export default function HistoryPage() {
  const [dates, setDates] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("studyDates");
    const savedDates = stored ? JSON.parse(stored) : [];

    const sortedDates = savedDates.sort().reverse();
    setDates(sortedDates);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-[400px]">
        
        <h1 className="text-2xl font-bold mb-6 text-center">
          Study History
        </h1>

        {dates.length === 0 ? (
          <p className="text-center text-gray-500">
            No study history yet
          </p>
        ) : (
          <ul className="space-y-2">
            {dates.map((date, index) => (
              <li
                key={index}
                className="border p-2 rounded text-center"
              >
                {date}
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  );
}