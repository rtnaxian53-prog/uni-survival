export type ModuleId =
  | 'dashboard'
  | 'gpa'
  | 'study'
  | 'caj'
  | 'thesis'
  | 'ppt'
  | 'resume';

export type GpaScaleId = 'standard4' | 'pku4' | 'ustc43' | 'scale5';

export interface CourseItem {
  id: string;
  name: string;
  credit: number;
  score: number;
  type: '必修' | '选修' | '专业核心';
  semester: string;
}

export interface StudyResult {
  title: string;
  summary: string;
  keyPoints: { chapter: string; points: string[] }[];
  flashcards: { term: string; definition: string }[];
  examQuestions: { question: string; answer: string }[];
  mindmap: { topic: string; children: string[] }[];
  sourceStats: { chars: number; sections: number; mode: 'local' | 'ai' };
}

export type ResumeLayoutStyle = 'classic' | 'sidebar' | 'academic' | 'banner';
export type PhotoShape = 'rect' | 'rounded' | 'circle';

export interface ResumeData {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  school: string;
  major: string;
  graduation: string;
  gpa: string;
  summary: string;
  photo: string;
  showPhoto: boolean;
  photoShape: PhotoShape;
  experiences: {
    id: string;
    org: string;
    role: string;
    period: string;
    bullets: string[];
  }[];
  projects: {
    id: string;
    name: string;
    role: string;
    period: string;
    bullets: string[];
  }[];
  skills: string;
  awards: string;
}
