"use client";

import { useState, useEffect } from "react";

export default function StudyButton() {
  const [message, setMessage] = useState("");

  const handleStudy = () => {
    const today = new Date().toISOString().split("T")[0];

    const stored = localStorage.getItem("studyDates");
    let dates: string[] = stored ? JSON.parse(stored) : [];

    if (dates.includes(today)) {
      setMessage("You already marked today!");
      return;
    }

    dates.push(today);
    localStorage.setItem("studyDates", JSON.stringify(dates));

    setMessage("Study recorded successfully!");
  };

  return (
    <div>
      <button
        onClick={handleStudy}
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
      >
        I Studied Today
      </button>

      {message && (
        <p className="text-sm text-green-600 mt-2">{message}</p>
      )}
    </div>
  );
}