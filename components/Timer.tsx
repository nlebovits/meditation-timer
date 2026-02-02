"use client";

import { useState } from "react";

interface TimerProps {
  onSessionComplete: (duration: number) => void;
}

export default function Timer({ onSessionComplete }: TimerProps) {
  const [selectedDuration, setSelectedDuration] = useState<number>(300); // 5 min default
  const [customMinutes, setCustomMinutes] = useState<string>("");

  const presets = [5, 10, 15, 20, 30]; // minutes

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-primary mb-8">Meditation Timer</h1>

      {/* Preset buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-6">
        {presets.map((minutes) => (
          <button
            key={minutes}
            onClick={() => setSelectedDuration(minutes * 60)}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
              selectedDuration === minutes * 60
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {minutes} min
          </button>
        ))}
      </div>

      {/* Custom duration input */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom duration (minutes)
        </label>
        <input
          type="number"
          min="1"
          max="120"
          value={customMinutes}
          onChange={(e) => {
            setCustomMinutes(e.target.value);
            const minutes = parseInt(e.target.value);
            if (minutes > 0) {
              setSelectedDuration(minutes * 60);
            }
          }}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Enter minutes"
        />
      </div>

      {/* Start button (placeholder) */}
      <button className="px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors">
        Start Meditation
      </button>
    </div>
  );
}
