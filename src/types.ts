/**
 * Types for NurseHelp for Ayomi
 */

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  topic?: string;
  extractedText: string;
  difficultyRating: 'Easy' | 'Medium' | 'Hard' | 'Council Wahala';
  createdAt: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  subject: string;
  topic?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Council Wahala';
  isBookmarked: boolean;
  materialId?: string;
  nextReviewAt?: string;
  box?: number; // Spaced repetition bucket
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  mnemonicTip?: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  isMockExam: boolean;
  durationMinutes?: number;
  questions: QuizQuestion[];
  materialId?: string;
}

export interface ScoreEntry {
  id: string;
  quizTitle: string;
  subject: string;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  isMock: boolean;
  createdAt: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}

export interface UserProfile {
  displayName: string;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate?: string;
}

export interface StudySession {
  id: string;
  subject: string;
  durationMinutes: number;
  createdAt: string;
}

export interface MnemonicEntry {
  id: string;
  concept: string;
  mnemonic: string;
  explanation: string;
  subject: string;
  createdAt: string;
}
