export type ThemeMode = 'notebook' | 'dark' | 'campus';

export type AiTarget = 'in-app' | 'google-ai' | 'gemini' | 'chatgpt';

export type QuestionMarks = 1 | 2 | 3 | 4 | 5 | 6;

export type QuestionType = 'MCQ' | 'FIB' | 'VSA' | 'SA' | 'LA';

export type PaperCode =
  | 'M1-25'
  | 'M2-25'
  | 'M3-25'
  | 'M1-26'
  | 'M2-26'
  | 'M3-26'
  | 'M4-26'
  | 'M5-26';

export interface SubjectInfo {
  id: string;
  code: string;
  name: string;
  shortName: string;
  status: 'active' | 'coming-soon';
  chapterCount: number;
  questionCount: number;
  description: string;
  syllabusPreview: string[];
}

export interface MathTopic {
  id: string;
  number: string;
  title: string;
  chapterId: number;
}

export interface MathChapter {
  id: number;
  title: string;
  topics: MathTopic[];
}

export interface MathOption {
  label: string;
  text: string;
}

export interface MathQuestion {
  id: string;
  chapterId: number;
  topicId: string;
  topicTitle: string;
  paperCode: PaperCode;
  paperQRef: string;
  marks: QuestionMarks;
  questionType: QuestionType;
  promptLatex: string;
  options?: MathOption[];
  fibBracket?: string[];
  note?: string;
}
