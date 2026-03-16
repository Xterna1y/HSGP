import type { Student, Advisor, User } from '../types';

// Storage keys
const STORAGE_KEYS = {
  USERS: 'hsgp_users',
  CURRENT_USER: 'hsgp_current_user',
  GOALS: 'hsgp_goals',
  REFLECTIONS: 'hsgp_reflections',
  CHALLENGES: 'hsgp_challenges',
  WELLBEING: 'hsgp_wellbeing',
  CHATS: 'hsgp_chats',
};

// Initial seed data
const seedStudents: any[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@taylors.edu.my',
    password: 'student123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    advisorId: '10',
    preferences: {
      theme: 'light',
      notifications: true,
      weeklyReminder: true,
      privacyLevel: 'advisor_only'
    },
    growthScore: 85
  },
  {
    id: '2',
    name: 'Alice Smith',
    email: 'alice@taylors.edu.my',
    password: 'student123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    advisorId: '10',
    preferences: {
      theme: 'light',
      notifications: true,
      weeklyReminder: false,
      privacyLevel: 'public'
    },
    growthScore: 92
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@taylors.edu.my',
    password: 'student123',
    role: 'student',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    advisorId: '10',
    preferences: {
      theme: 'dark',
      notifications: true,
      weeklyReminder: true,
      privacyLevel: 'private'
    },
    growthScore: 45
  }
];

const seedAdvisors: any[] = [
  {
    id: '10',
    name: 'Dr. Sarah Wilson',
    email: 'sarah@taylors.edu.my',
    password: 'advisor123',
    role: 'advisor',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    department: 'Computer Science',
    students: ['1', '2', '3']
  }
];

const seedGoals = [
  { id: '1', userId: '1', title: 'Complete Thesis Draft', description: 'Finish the first draft of the research thesis.', progress: 65, deadline: '2026-03-15', status: 'pending', category: 'academic', priority: 'high' },
  { id: '2', userId: '1', title: 'Master React Hooks', description: 'Deep dive into advanced React hooks.', progress: 90, deadline: '2026-02-28', status: 'pending', category: 'career', priority: 'medium' }
];

const seedReflections = [
  { id: '1', userId: '1', date: '2026-02-24', content: 'Today was productive. I managed to finish the UI design for the dashboard.', mood: 'happy' }
];

const seedChallenges = [
  { id: '1', userId: '1', title: 'Public Speaking', description: 'Give a 5-minute presentation in class.', status: 'in_progress', points: 50 },
  { id: '2', userId: '1', title: 'Team Leadership', description: 'Lead a group project for the semester.', status: 'available', points: 100 },
  { id: '3', userId: '1', title: 'Community Service', description: 'Volunteer for 10 hours at a local shelter.', status: 'completed', points: 150 }
];

const seedWellbeing = [
  { userId: '1', date: '2026-02-19', moodScore: 4, stressLevel: 2 },
  { userId: '1', date: '2026-02-20', moodScore: 3, stressLevel: 4 },
  { userId: '1', date: '2026-02-21', moodScore: 5, stressLevel: 1 },
  { userId: '1', date: '2026-02-22', moodScore: 4, stressLevel: 3 },
  { userId: '1', date: '2026-02-23', moodScore: 2, stressLevel: 5 },
  { userId: '1', date: '2026-02-24', moodScore: 4, stressLevel: 2 },
  { userId: '1', date: '2026-02-25', moodScore: 5, stressLevel: 1 }
];

// Helper functions
function getFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  const stored = localStorage.getItem(key);

  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }

  return JSON.parse(stored);
}

function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// Initialize storage
export function initializeStorage(): void {
  const users = getFromStorage<any[]>(STORAGE_KEYS.USERS, []);

  if (users.length === 0) {
    const seededUsers = [...seedStudents, ...seedAdvisors];
    saveToStorage(STORAGE_KEYS.USERS, seededUsers);
  }

  getFromStorage(STORAGE_KEYS.GOALS, seedGoals);
  getFromStorage(STORAGE_KEYS.REFLECTIONS, seedReflections);
  getFromStorage(STORAGE_KEYS.CHALLENGES, seedChallenges);
  getFromStorage(STORAGE_KEYS.WELLBEING, seedWellbeing);
  getFromStorage(STORAGE_KEYS.CHATS, []);
}

// Login with password check
export function login(email: string, password: string): User | null {
  const users: any[] = getFromStorage(STORAGE_KEYS.USERS, []);

  console.log("Users in storage:", users);
  console.log("Login attempt:", email, password);

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    saveToStorage(STORAGE_KEYS.CURRENT_USER, user);
    return user;
  }

  return null;
}

// Register new user
export function register(name: string, email: string, password: string, role: 'student' | 'advisor'): User | null {
  const users: any[] = getFromStorage(STORAGE_KEYS.USERS, []);

  if (users.find(u => u.email === email)) {
    return null;
  }

  const newUser = {
    id: Math.random().toString(36).substr(2, 9),
    name,
    email,
    password,
    role,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s/g, '')}`
  };

  users.push(newUser);
  saveToStorage(STORAGE_KEYS.USERS, users);
  saveToStorage(STORAGE_KEYS.CURRENT_USER, newUser);

  return newUser;
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

export function getCurrentUser(): User | null {
  return getFromStorage(STORAGE_KEYS.CURRENT_USER, null);
}

// Goals
export function getUserGoals(userId: string) {
  const goals = getFromStorage<any[]>(STORAGE_KEYS.GOALS, []);
  return goals.filter(g => g.userId === userId);
}

export function addGoal(goal: any) {
  const goals = getFromStorage<any[]>(STORAGE_KEYS.GOALS, []);
  goals.push(goal);
  saveToStorage(STORAGE_KEYS.GOALS, goals);
}

export function updateGoal(goalId: string, updates: any) {
  const goals = getFromStorage<any[]>(STORAGE_KEYS.GOALS, []);
  const index = goals.findIndex(g => g.id === goalId);

  if (index !== -1) {
    goals[index] = { ...goals[index], ...updates };
    saveToStorage(STORAGE_KEYS.GOALS, goals);
  }
}

export function deleteGoal(goalId: string) {
  const goals = getFromStorage<any[]>(STORAGE_KEYS.GOALS, []);
  saveToStorage(STORAGE_KEYS.GOALS, goals.filter(g => g.id !== goalId));
}

// Reflections
export function getUserReflections(userId: string) {
  const reflections = getFromStorage<any[]>(STORAGE_KEYS.REFLECTIONS, []);
  return reflections.filter(r => r.userId === userId);
}

export function addReflection(reflection: any) {
  const reflections = getFromStorage<any[]>(STORAGE_KEYS.REFLECTIONS, []);
  reflections.unshift(reflection);
  saveToStorage(STORAGE_KEYS.REFLECTIONS, reflections);
}

// Wellbeing
export function getUserWellbeing(userId: string) {
  const wellbeing = getFromStorage<any[]>(STORAGE_KEYS.WELLBEING, []);
  return wellbeing.filter(w => w.userId === userId);
}

export function addWellbeingEntry(entry: any) {
  const wellbeing = getFromStorage<any[]>(STORAGE_KEYS.WELLBEING, []);
  wellbeing.push(entry);
  saveToStorage(STORAGE_KEYS.WELLBEING, wellbeing);
}

// Challenges
export function getUserChallenges(userId: string) {
  const challenges = getFromStorage<any[]>(STORAGE_KEYS.CHALLENGES, []);
  return challenges.filter(c => c.userId === userId);
}

export function updateChallenge(challengeId: string, updates: any) {
  const challenges = getFromStorage<any[]>(STORAGE_KEYS.CHALLENGES, []);
  const index = challenges.findIndex(c => c.id === challengeId);

  if (index !== -1) {
    challenges[index] = { ...challenges[index], ...updates };
    saveToStorage(STORAGE_KEYS.CHALLENGES, challenges);
  }
}

// Users
export function getAllUsers(): User[] {
  return getFromStorage(STORAGE_KEYS.USERS, []);
}

export function updateUser(userId: string, updates: Partial<User>) {
  const users = getFromStorage<any[]>(STORAGE_KEYS.USERS, []);
  const index = users.findIndex(u => u.id === userId);

  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    saveToStorage(STORAGE_KEYS.USERS, users);

    const currentUser = getCurrentUser();
    if (currentUser?.id === userId) {
      saveToStorage(STORAGE_KEYS.CURRENT_USER, users[index]);
    }
  }
}

export function deleteUser(userId: string) {
  const users = getFromStorage<any[]>(STORAGE_KEYS.USERS, []);
  saveToStorage(STORAGE_KEYS.USERS, users.filter(u => u.id !== userId));
}

export function updatePassword(email: string, newPassword: string): boolean {
  const users = getFromStorage<any[]>(STORAGE_KEYS.USERS, []);

  const index = users.findIndex(u => u.email === email);

  if (index !== -1) {
    users[index].password = newPassword;
    saveToStorage(STORAGE_KEYS.USERS, users);
    return true;
  }

  return false;
}