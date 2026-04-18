export type ResourceType = 'video' | 'pdf' | 'revision' | 'link';

export interface Subject {
  id?: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  displayOrder?: number;
  isFeatured?: boolean;
}

export interface Chapter {
  id?: string;
  subjectId: string;
  name: string;
  slug: string;
  description?: string;
  chapterNumber: number;
  bookName?: string;
  displayOrder?: number;
}

export interface Topic {
  id?: string;
  chapterId: string;
  name: string;
  slug: string;
  description?: string;
  displayOrder?: number;
  content_easy?: string;
  content_exam?: string;
  content_advanced?: string;
}

export interface Resource {
  id?: string;
  type: ResourceType;
  subjectId?: string;
  chapterId?: string;
  topicId?: string;
  title: string;
  url: string;
  description?: string;
  isFeatured?: boolean;
}

export interface TestQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface Test {
  id?: string;
  chapterId?: string;
  topicId?: string;
  title: string;
  duration?: number;
  questions: TestQuestion[];
}

export interface StudentProgress {
  userId: string;
  chapterId: string;
  topicId: string;
  status: 'not_started' | 'reading' | 'revised';
  updatedAt: any;
}
