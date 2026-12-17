import { PyqPaper } from '../types';
import { PYQ_MATH_2026_EXAM_1 } from './pyqMath2026Exam1';
import { PYQ_MATH_2026_EXAM_2 } from './pyqMath2026Exam2';

export const ALL_PYQ_PAPERS: PyqPaper[] = [
  PYQ_MATH_2026_EXAM_1,
  PYQ_MATH_2026_EXAM_2,
];

export function getPyqYearsForSubject(subjectId: string): number[] {
  const years = new Set<number>();
  for (const paper of ALL_PYQ_PAPERS) {
    if (paper.subjectId === subjectId) {
      years.add(paper.year);
    }
  }
  return [...years].sort((a, b) => b - a);
}

export function getPyqPapersForSubjectAndYear(
  subjectId: string,
  year: number
): PyqPaper[] {
  return ALL_PYQ_PAPERS.filter(
    (paper) => paper.subjectId === subjectId && paper.year === year
  );
}
