import { create } from 'zustand';
import type { User, AcademicGoal, ReflectionEntry, LeadershipChallenge, WellbeingData } from '../types';
import * as storage from './storage';

interface AppState {
  user: User | null;
  goals: AcademicGoal[];
  reflections: ReflectionEntry[];
  challenges: LeadershipChallenge[];
  wellbeing: WellbeingData[];
  isAuthenticated: boolean;
  showIntervention: boolean;
  interventionMessage: string;

  initialize: () => void;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, role: 'student' | 'advisor') => boolean;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;

  addGoal: (goal: Omit<AcademicGoal, 'id' | 'userId'>) => void;
  updateGoal: (id: string, updates: Partial<AcademicGoal>) => void;
  deleteGoal: (id: string) => void;

  addReflection: (entry: Omit<ReflectionEntry, 'id' | 'userId'>) => void;

  updateChallenge: (id: string, status: LeadershipChallenge['status']) => void;

  addWellbeingEntry: (entry: Omit<WellbeingData, 'userId'>) => void;
  checkWellbeingIntervention: () => void;
  dismissIntervention: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  goals: [],
  reflections: [],
  challenges: [],
  wellbeing: [],
  isAuthenticated: false,
  showIntervention: false,
  interventionMessage: '',

  initialize: () => {
    storage.initializeStorage();
    const user = storage.getCurrentUser();

    if (user) {
      const goals = storage.getUserGoals(user.id);
      const reflections = storage.getUserReflections(user.id);
      const challenges = storage.getUserChallenges(user.id);
      const wellbeing = storage.getUserWellbeing(user.id);

      set({
        user,
        goals,
        reflections,
        challenges,
        wellbeing,
        isAuthenticated: true
      });
    }
  },

  login: (email, password) => {
    const user = storage.login(email, password);

    if (user) {
      const goals = storage.getUserGoals(user.id);
      const reflections = storage.getUserReflections(user.id);
      const challenges = storage.getUserChallenges(user.id);
      const wellbeing = storage.getUserWellbeing(user.id);

      set({
        user,
        goals,
        reflections,
        challenges,
        wellbeing,
        isAuthenticated: true
      });

      return true;
    }

    return false;
  },

  register: (name, email, password, role) => {
    const user = storage.register(name, email, password, role);

    if (user) {
      set({
        user,
        isAuthenticated: true,
        goals: [],
        reflections: [],
        challenges: [],
        wellbeing: []
      });

      return true;
    }

    return false;
  },

  logout: () => {
    storage.logout();

    set({
      user: null,
      goals: [],
      reflections: [],
      challenges: [],
      wellbeing: [],
      isAuthenticated: false,
      showIntervention: false,
      interventionMessage: ''
    });
  },

  updateUser: (updates) => {
    const { user } = get();

    if (user) {
      storage.updateUser(user.id, updates);
      const updatedUser = { ...user, ...updates };

      set({ user: updatedUser });
    }
  },

  addGoal: (goal) => {
    const { user, goals } = get();

    if (user) {
      const newGoal: AcademicGoal = {
        ...goal,
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id
      };

      storage.addGoal(newGoal);

      set({
        goals: [...goals, newGoal]
      });
    }
  },

  updateGoal: (id, updates) => {
    const { goals } = get();

    storage.updateGoal(id, updates);

    const updated = goals.map(g =>
      g.id === id ? { ...g, ...updates } : g
    );

    set({ goals: updated });
  },

  deleteGoal: (id) => {
    const { goals } = get();

    storage.deleteGoal(id);

    set({
      goals: goals.filter(g => g.id !== id)
    });
  },

  addReflection: (entry) => {
    const { user, reflections } = get();

    if (user) {
      const newEntry: ReflectionEntry = {
        ...entry,
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id
      };

      storage.addReflection(newEntry);

      set({
        reflections: [newEntry, ...reflections]
      });
    }
  },

  updateChallenge: (id, status) => {
    const { challenges } = get();

    storage.updateChallenge(id, { status });

    const updated = challenges.map(c =>
      c.id === id ? { ...c, status } : c
    );

    set({ challenges: updated });
  },

  addWellbeingEntry: (entry) => {
    const { user, wellbeing } = get();

    if (user) {
      const newEntry: WellbeingData = {
        ...entry,
        userId: user.id
      };

      storage.addWellbeingEntry(newEntry);

      const updated = [...wellbeing, newEntry];

      set({ wellbeing: updated });

      get().checkWellbeingIntervention();
    }
  },

  checkWellbeingIntervention: () => {
    const { wellbeing } = get();

    if (wellbeing.length === 0) return;

    const recent = wellbeing.slice(-7);

    const avgMood =
      recent.reduce((acc, w) => acc + w.moodScore, 0) / recent.length;

    const avgStress =
      recent.reduce((acc, w) => acc + w.stressLevel, 0) / recent.length;

    if (avgMood < 2.5 && avgStress > 3) {
      set({
        showIntervention: true,
        interventionMessage:
          "We noticed your mood has been low and stress levels high. Consider reaching out to your advisor or counselor for support. Remember, it's okay to ask for help!"
      });
    }
  },

  dismissIntervention: () => {
    set({
      showIntervention: false
    });
  }
}));