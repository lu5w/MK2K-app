
import { User, DailyLog, HabitDefinition } from '../types';

const USERS_KEY = 'yod_db_users';
const LOGS_KEY = 'yod_db_logs';
const HABITS_KEY = 'yod_db_habits';

export const storage = {
  // User Management
  getUsers: (): User[] => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  
  saveUser: (user: User) => {
    const users = storage.getUsers();
    const existingIdx = users.findIndex(u => u.email === user.email);
    if (existingIdx > -1) {
      users[existingIdx] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  findUserByEmail: (email: string): User | undefined => {
    return storage.getUsers().find(u => u.email === email);
  },

  // Log Management (Scoped per user)
  getLogs: (userId: string): DailyLog[] => {
    const allLogs: DailyLog[] = JSON.parse(localStorage.getItem(LOGS_KEY) || '[]');
    return allLogs.filter(l => l.userId === userId);
  },

  saveLog: (userId: string, log: DailyLog) => {
    const allLogs: DailyLog[] = JSON.parse(localStorage.getItem(LOGS_KEY) || '[]');
    const filtered = allLogs.filter(l => !(l.userId === userId && l.date === log.date));
    filtered.push(log);
    localStorage.setItem(LOGS_KEY, JSON.stringify(filtered));
  },

  // Habit Management (Scoped per user)
  getHabits: (userId: string): HabitDefinition[] => {
    const allHabits: Record<string, HabitDefinition[]> = JSON.parse(localStorage.getItem(HABITS_KEY) || '{}');
    return allHabits[userId] || [];
  },

  saveHabits: (userId: string, habits: HabitDefinition[]) => {
    const allHabits: Record<string, HabitDefinition[]> = JSON.parse(localStorage.getItem(HABITS_KEY) || '{}');
    allHabits[userId] = habits;
    localStorage.setItem(HABITS_KEY, JSON.stringify(allHabits));
  }
};
