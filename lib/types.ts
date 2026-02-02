export interface MeditationSession {
  id: string;
  timestamp: string; // ISO 8601
  duration: number; // seconds actually meditated
}

export interface AppSettings {
  leadInDuration: number; // seconds (3, 5, or 10)
  volume: number; // 0-100
}

export interface AppData {
  sessions: MeditationSession[];
  settings: AppSettings;
}
