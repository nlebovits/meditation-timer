"use client";

import { MeditationSession } from "@/lib/types";

interface SessionListProps {
  sessions: MeditationSession[];
}

export default function SessionList({ sessions }: SessionListProps) {
  const sortedSessions = [...sessions].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const totalSessions = sessions.length;
  const totalMinutes = Math.floor(
    sessions.reduce((sum, s) => sum + s.duration, 0) / 60
  );

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-primary mb-6">History</h1>

      {/* Stats */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Statistics</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Total Sessions</p>
            <p className="text-2xl font-bold text-primary">{totalSessions}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Total Time</p>
            <p className="text-2xl font-bold text-primary">{totalMinutes}m</p>
          </div>
        </div>
      </div>

      {/* Session list */}
      <div className="space-y-3">
        {sortedSessions.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No sessions yet</p>
        ) : (
          sortedSessions.map((session) => (
            <div
              key={session.id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">
                    {formatDuration(session.duration)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatDate(session.timestamp)}
                  </p>
                </div>
                <div className="text-green-600 font-semibold">✓</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
