"use client";

import { useState, useEffect, useRef } from "react";
import { getSettings } from "@/lib/storage";
import { initAudio, playGong } from "@/lib/audio";

interface TimerProps {
  onSessionComplete: (duration: number) => void;
}

type TimerState = "idle" | "leadIn" | "active" | "paused";

export default function Timer({ onSessionComplete }: TimerProps) {
  const [selectedDuration, setSelectedDuration] = useState<number>(300);
  const [customMinutes, setCustomMinutes] = useState<string>("");
  const [state, setState] = useState<TimerState>("idle");
  const [leadInRemaining, setLeadInRemaining] = useState<number>(0);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [wakeLock, setWakeLock] = useState<WakeLockSentinel | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const presets = [5, 10, 15, 20, 30];

  // Initialize audio on mount
  useEffect(() => {
    initAudio();

    // Request notification permission
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  // Lead-in countdown effect
  useEffect(() => {
    if (state === "leadIn" && leadInRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setLeadInRemaining((prev) => {
          if (prev <= 1) {
            const settings = getSettings();
            playGong(settings.volume);
            setState("active");
            setTimeRemaining(selectedDuration);
            setStartTime(Date.now());
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [state, leadInRemaining, selectedDuration]);

  // Main timer countdown effect
  useEffect(() => {
    if (state === "active") {
      intervalRef.current = setInterval(() => {
        const now = Date.now();
        const elapsed = Math.floor((now - startTime) / 1000);
        const remaining = selectedDuration - elapsed;

        if (remaining <= 0) {
          const settings = getSettings();
          playGong(settings.volume);
          onSessionComplete(selectedDuration);

          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("Meditation Complete", {
              body: "Your meditation session has ended.",
              icon: "/icon-192.png",
            });
          }

          setState("idle");
          setTimeRemaining(0);
          setElapsedTime(0);
          if (intervalRef.current) clearInterval(intervalRef.current);
        } else {
          setTimeRemaining(remaining);
          setElapsedTime(elapsed);
        }
      }, 1000);

      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }
  }, [state, startTime, selectedDuration, onSessionComplete]);

  // Wake lock effect
  useEffect(() => {
    const requestWakeLock = async () => {
      if ("wakeLock" in navigator && state === "active") {
        try {
          const lock = await navigator.wakeLock.request("screen");
          setWakeLock(lock);
        } catch (error) {
          console.error("Wake lock failed:", error);
        }
      }
    };

    const releaseWakeLock = async () => {
      if (wakeLock) {
        try {
          await wakeLock.release();
          setWakeLock(null);
        } catch (error) {
          console.error("Wake lock release failed:", error);
        }
      }
    };

    if (state === "active") {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }

    return () => {
      releaseWakeLock();
    };
  }, [state]);

  // Page visibility handler
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && state === "active") {
        console.log("Page hidden, timer continues");
      } else if (!document.hidden && state === "active") {
        const now = Date.now();
        const elapsed = Math.floor((now - startTime) / 1000);
        const remaining = selectedDuration - elapsed;
        setTimeRemaining(remaining);
        setElapsedTime(elapsed);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [state, startTime, selectedDuration]);

  const handleStart = () => {
    const settings = getSettings();
    setLeadInRemaining(settings.leadInDuration);
    setState("leadIn");
  };

  const handlePause = () => {
    setState("paused");
  };

  const handleResume = () => {
    setStartTime(Date.now() - elapsedTime * 1000);
    setState("active");
  };

  const handleStop = () => {
    onSessionComplete(elapsedTime);
    setState("idle");
    setTimeRemaining(0);
    setElapsedTime(0);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-primary mb-8">Meditation Timer</h1>

      {state === "idle" && (
        <>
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

          <button
            onClick={handleStart}
            className="px-8 py-4 bg-primary text-white rounded-lg font-semibold text-lg hover:bg-opacity-90 transition-colors"
          >
            Start Meditation
          </button>
        </>
      )}

      {state === "leadIn" && (
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Starting in</p>
          <p className="text-6xl font-bold text-primary">{leadInRemaining}</p>
        </div>
      )}

      {(state === "active" || state === "paused") && (
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Time Remaining</p>
          <p className="text-6xl font-bold text-primary mb-8">
            {Math.floor(timeRemaining / 60)}:
            {String(timeRemaining % 60).padStart(2, "0")}
          </p>

          <div className="flex gap-4">
            {state === "active" && (
              <button
                onClick={handlePause}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
              >
                Pause
              </button>
            )}
            {state === "paused" && (
              <button
                onClick={handleResume}
                className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-opacity-90"
              >
                Resume
              </button>
            )}
            <button
              onClick={handleStop}
              className="px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600"
            >
              Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
