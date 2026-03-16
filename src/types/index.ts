export interface User {
  id: string;
  name: string;
  email: string;
  password: string; // added for login authentication
  role: 'student' | 'advisor' | 'admin';
  avatar?: string;
}

export interface Student extends User {
  role: 'student';
  advisorId?: string;
  preferences: StudentPreferences;
  growthScore: number;
}

export interface Advisor extends User {
  role: 'advisor';
  department: string;
  students: string[];
}

export interface StudentPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  weeklyReminder: boolean;
  privacyLevel: 'public' | 'advisor_only' | 'private';
}

export interface AcademicGoal {
  id: string;
  userId: string; // added because goals belong to a user
  title: string;
  description: string;
  progress: number;
  deadline: string;
  status: 'pending' | 'completed';
  category: 'academic' | 'personal' | 'career' | 'health';
  priority: 'low' | 'medium' | 'high';
}

export interface ReflectionEntry {
  id: string;
  userId: string; // added because reflections belong to a user
  date: string;
  content: string;
  mood: 'happy' | 'neutral' | 'sad' | 'stressed' | 'excited';
}

export interface LeadershipChallenge {
  id: string;
  userId: string; // added
  title: string;
  description: string;
  status: 'available' | 'in_progress' | 'completed';
  points: number;
}

export interface WellbeingData {
  userId: string; // added
  date: string;
  moodScore: number;
  stressLevel: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Chat {
  id: string;
  advisorId: string;
  studentId: string;
  messages: Message[];
}