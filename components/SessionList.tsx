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
      <h1 className="text-3xl font-bold text-white mb-6">History</h1>

      {/* Stats */}
      <div className="bg-transparent border-2 border-white rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Statistics</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-white/70 text-sm">Total Sessions</p>
            <p className="text-2xl font-bold text-white">{totalSessions}</p>
          </div>
          <div>
            <p className="text-white/70 text-sm">Total Time</p>
            <p className="text-2xl font-bold text-white">{totalMinutes}m</p>
          </div>
        </div>
      </div>

      {/* Session list */}
      <div className="space-y-3">
        {sortedSessions.length === 0 ? (
          <p className="text-white/60 text-center py-8">No sessions yet</p>
        ) : (
          sortedSessions.map((session) => (
            <div
              key={session.id}
              className="bg-transparent border-2 border-white rounded-lg p-4 hover:bg-white/10 transition-colors"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-white">
                    {formatDuration(session.duration)}
                  </p>
                  <p className="text-sm text-white/70">
                    {formatDate(session.timestamp)}
                  </p>
                </div>
                <div className="text-white font-semibold">✓</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
