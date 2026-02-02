"use client";

import { useEffect, useState } from "react";
import { getSettings, updateSettings } from "@/lib/storage";

export default function SettingsPage() {
  const [leadInDuration, setLeadInDuration] = useState<number>(5);
  const [volume, setVolume] = useState<number>(75);

  useEffect(() => {
    const settings = getSettings();
    setLeadInDuration(settings.leadInDuration);
    setVolume(settings.volume);
  }, []);

  const handleLeadInChange = (duration: number) => {
    setLeadInDuration(duration);
    updateSettings({ leadInDuration: duration });
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    updateSettings({ volume: newVolume });
  };

  const leadInOptions = [3, 5, 10]; // seconds

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-white mb-6">Settings</h1>

      {/* Lead-in duration */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Lead-in Duration</h2>
        <p className="text-sm text-white/70 mb-4">
          Countdown before meditation begins
        </p>
        <div className="flex gap-3">
          {leadInOptions.map((duration) => (
            <button
              key={duration}
              onClick={() => handleLeadInChange(duration)}
              className={`px-6 py-3 rounded-lg font-semibold transition-colors border-2 ${
                leadInDuration === duration
                  ? "bg-white text-primary border-white"
                  : "bg-transparent text-white border-white hover:bg-white/10"
              }`}
            >
              {duration}s
            </button>
          ))}
        </div>
      </div>

      {/* Volume slider */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Gong Volume</h2>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => handleVolumeChange(parseInt(e.target.value))}
            className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
          />
          <span className="text-lg font-semibold text-white w-12">
            {volume}%
          </span>
        </div>
      </div>
    </div>
  );
}
