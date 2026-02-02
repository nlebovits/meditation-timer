"use client";

import { useEffect, useState } from "react";
import SessionList from "@/components/SessionList";
import { getSessions } from "@/lib/storage";
import { MeditationSession } from "@/lib/types";

export default function HistoryPage() {
  const [sessions, setSessions] = useState<MeditationSession[]>([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  return <SessionList sessions={sessions} />;
}
