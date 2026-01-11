
export type HabitKey = string;

export interface HabitDefinition {
  key: HabitKey;
  label: string;
  icon: string;
  description: string;
  isCustom?: boolean;
}

export interface DailyLog {
  id: string;
  userId: string;
  date: string; // ISO format YYYY-MM-DD
  habits: Record<HabitKey, boolean>;
  timestamp: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Stored for simulation purposes in this demo
  avatar?: string; // Base64 or URL
  joinedAt: string;
  streak: number;
  totalDays: number;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  achieved: boolean;
}

export enum AppTab {
  TRACKER = 'tracker',
  DASHBOARD = 'dashboard',
  COMMUNITY = 'community',
  BADGES = 'badges',
  SETTINGS = 'settings'
}

export interface StageInfo {
  name: string;
  duration: string;
  goal: string;
  color: string;
}
