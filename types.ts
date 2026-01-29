export enum CourseLevel {
  BEGINNER = 'Débutant',
  INTERMEDIATE = 'Intermédiaire',
  ADVANCED = 'Avancé',
}

export enum CourseType {
  FREE = 'Gratuit',
  PAID = 'Payant',
}

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g., "10:00"
  videoUrl?: string; // Placeholder
  content: string; // Markdown/HTML content
  resources: { name: string; url: string; type: 'PDF' | 'LINK' | 'TEMPLATE' }[];
  isCompleted: boolean;
  isLocked: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  level: CourseLevel;
  type: CourseType;
  price: number; // In Francs (F)
  duration: string; // Total duration
  modules: Module[];
  tags: string[];
  instructor: string;
}

export interface UserProgress {
  courseId: string;
  completedLessonIds: string[];
  lastAccessed: string; // ISO Date
  certificateUrl?: string;
  progressPercent: number;
}

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  enrolledCourses: string[]; // Course IDs (for students)
  avatar?: string;
}

export interface AITool {
  id: string;
  name: string;
  category: 'Content' | 'SEO' | 'Design' | 'Analytics' | 'Automation' | 'Video';
  description: string;
  priceModel: string;
  rating: number;
  tags: string[];
}

export enum ProjectSector {
  RETAIL = 'Retail & E-commerce',
  BANKING = 'Banque & Finance',
  TELCO = 'Télécommunications',
  NGO = 'ONG & Associatif',
  B2B = 'Services B2B'
}