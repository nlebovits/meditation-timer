"use client";

import Timer from "@/components/Timer";
import { addSession } from "@/lib/storage";

export default function Home() {
  const handleSessionComplete = (duration: number) => {
    addSession(duration);
  };

  return <Timer onSessionComplete={handleSessionComplete} />;
}
