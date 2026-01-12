import React from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl?: string;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface Module {
  id: string;
  title: string;
  lessonCount: number;
  icon: React.ReactNode;
  lessons: Lesson[];
  pdfUrl?: string;
  description?: string;
  externalLinkUrl?: string;
  externalLinkLabel?: string;
}

export type ViewState = 'dashboard' | 'module_detail' | 'lesson_player' | 'profile';
export type AuthView = 'login' | 'register' | 'forgot-password' | 'reset-password';