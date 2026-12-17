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

export type PyqPart = 'A' | 'B' | 'C' | 'D' | 'E';

export type PyqFigureId =
  | 'exam1-q37-line'
  | 'exam1-q44-sinx'
  | 'exam1-q46-lpp'
  | 'exam2-q36-section'
  | 'exam2-q44-circle'
  | 'exam2-q46-lpp';

export interface PyqAnswerStep {
  contentLatex: string;
  marks: string;
  figureId?: PyqFigureId;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface PyqQuestion {
  id: string;
  paperId: string;
  qNumber: number;
  isOrOption?: boolean;
  displayNumber: string;
  part: PyqPart;
  sectionLabel: string;
  marks: QuestionMarks;
  questionType: QuestionType;
  promptLatex: string;
  options?: MathOption[];
  fibBracket?: string[];
  answerSteps: PyqAnswerStep[];
  alternateMethodSteps?: PyqAnswerStep[];
  answerNote?: string;
}

export interface PyqPaper {
  id: string;
  subjectId: string;
  year: number;
  title: string;
  subtitle: string;
  paperCodeLabel: string;
  maxMarks: number;
  instructions: string[];
  fibBracket: string[];
  questions: PyqQuestion[];
}

export interface SolvableQuestion {
  id: string;
  marks: QuestionMarks;
  questionType: QuestionType;
  promptLatex: string;
  options?: MathOption[];
  fibBracket?: string[];
  referenceLabel: string;
  contextTitle: string;
  subLabel: string;
}

