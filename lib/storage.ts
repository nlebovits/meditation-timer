import { AppData, MeditationSession, AppSettings } from "./types";

const STORAGE_KEY = "meditation-timer-data";

const DEFAULT_DATA: AppData = {
  sessions: [],
  settings: {
    leadInDuration: 5,
    volume: 75,
  },
};

export function loadData(): AppData {
  if (typeof window === "undefined") return DEFAULT_DATA;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_DATA;
    return JSON.parse(stored);
  } catch (error) {
    console.error("Failed to load data:", error);
    return DEFAULT_DATA;
  }
}

export function saveData(data: AppData): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save data:", error);
  }
}

export function addSession(duration: number): void {
  const data = loadData();
  const session: MeditationSession = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    duration,
  };
  data.sessions.push(session);
  saveData(data);
}

export function getSettings(): AppSettings {
  return loadData().settings;
}

export function updateSettings(settings: Partial<AppSettings>): void {
  const data = loadData();
  data.settings = { ...data.settings, ...settings };
  saveData(data);
}

export function getSessions(): MeditationSession[] {
  return loadData().sessions;
}
