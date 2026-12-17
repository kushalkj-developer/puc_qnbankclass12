import { MathQuestion, PyqPaper, PyqQuestion, SolvableQuestion } from '../types';

function cleanLatexForExternalPrompt(input: string): string {
  return input
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, '')
    .replace(/\\begin\{bmatrix\}/g, '[')
    .replace(/\\end\{bmatrix\}/g, ']')
    .replace(/\\begin\{pmatrix\}/g, '(')
    .replace(/\\end\{pmatrix\}/g, ')')
    .replace(/\\begin\{cases\}/g, '{ ')
    .replace(/\\end\{cases\}/g, ' }')
    .replace(/\\\\/g, '; ')
    .replace(/\\dfrac/g, '\\frac')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function getMarksRubricGuidance(marks: number, questionType: string): string {
  if (marks === 1 && questionType === 'MCQ') {
    return 'Give a concise 2-3 line explanation, formula/reason, and clearly state the exact correct MCQ option (A/B/C/D) for 1 Mark.';
  }
  if (marks === 1 && questionType === 'FIB') {
    return 'Show quick working and clearly state the exact Fill-in-the-Blank answer chosen from the given bracket for 1 Mark.';
  }
  if (marks === 2) {
    return 'Write in KSEAB 2-Marks format: Formula/Substitution (1 Mark) + Simplification & Final Answer (1 Mark).';
  }
  if (marks === 3) {
    return 'Write in KSEAB 3-Marks format: Given & Formula/Property (1 Mark) + Step-by-step working (1 Mark) + Final Result/Conclusion (1 Mark).';
  }
  if (marks === 4) {
    return 'Write in KSEAB 4-Marks format with explicit step-by-step marks split (1+1+1+1), clearly showing LHL, RHL, f(c) or matrix equation steps to earn full 4/4 marks.';
  }
  if (marks === 5) {
    return 'Write in KSEAB 5-Marks board format with complete steps and mark distribution (1+1+1+1+1) — Given, Formula/Matrix/Derivation, Substitution, Simplification, and Final Conclusion.';
  }
  return 'Write in KSEAB 6-Marks board format with complete proof/graphical corner-point table and evaluation steps, showing the full 6-mark split (e.g. 3+3 or 6 marks).';
}

export function toSolvableFromMath(
  question: MathQuestion,
  chapterTitle: string
): SolvableQuestion {
  return {
    id: question.id,
    marks: question.marks,
    questionType: question.questionType,
    promptLatex: question.promptLatex,
    options: question.options,
    fibBracket: question.fibBracket,
    referenceLabel: `${question.paperCode} · ${question.paperQRef}`,
    contextTitle: chapterTitle,
    subLabel: question.topicTitle,
  };
}

export function toSolvableFromPyq(
  question: PyqQuestion,
  paper: PyqPaper
): SolvableQuestion {
  return {
    id: question.id,
    marks: question.marks,
    questionType: question.questionType,
    promptLatex: question.promptLatex,
    options: question.options,
    fibBracket: question.fibBracket,
    referenceLabel: `${paper.paperCodeLabel} · Q${question.displayNumber}`,
    contextTitle: `${paper.title} · Part ${question.part}`,
    subLabel: question.sectionLabel,
  };
}

export function buildSolvablePrompt(question: SolvableQuestion): string {
  const cleanQuestion = cleanLatexForExternalPrompt(question.promptLatex);
  const rubric = getMarksRubricGuidance(question.marks, question.questionType);

  const lines: string[] = [
    `Solve this Karnataka II PUC Mathematics (Subject Code: 35) KSEAB question for FULL ${question.marks} ${question.marks === 1 ? 'Mark' : 'Marks'}:`,
    ``,
    `Source: ${question.contextTitle} (${question.subLabel})`,
    `Reference: [${question.referenceLabel} | ${question.marks}M ${question.questionType}]`,
    ``,
    `Question: ${cleanQuestion}`,
  ];

  if (question.options && question.options.length > 0) {
    lines.push(
      `Options: ${question.options
        .map((opt) => `${opt.label}) ${cleanLatexForExternalPrompt(opt.text)}`)
        .join('   ')}`
    );
  }

  if (question.fibBracket && question.fibBracket.length > 0) {
    lines.push(`Bracket Choices: (${question.fibBracket.join(', ')})`);
  }

  lines.push('');
  lines.push(`KSEAB Evaluation Format Required: ${rubric}`);
  lines.push(
    'Present every step clearly with formulas and final boxed answer as expected in the KSEAB Scheme of Evaluation.'
  );

  return lines.join('\n');
}

export function buildSolvableLatexPrompt(question: SolvableQuestion): string {
  const rubric = getMarksRubricGuidance(question.marks, question.questionType);
  const lines: string[] = [
    `Karnataka II PUC Mathematics (Subject Code: 35) — ${question.marks} ${question.marks === 1 ? 'Mark' : 'Marks'} (${question.questionType})`,
    `Source: ${question.contextTitle} — ${question.subLabel}`,
    `Paper Reference: ${question.referenceLabel}`,
    ``,
    `Question:`,
    question.promptLatex,
  ];

  if (question.options && question.options.length > 0) {
    lines.push('');
    lines.push('Options:');
    for (const opt of question.options) {
      lines.push(`${opt.label}) ${opt.text}`);
    }
  }

  if (question.fibBracket && question.fibBracket.length > 0) {
    lines.push('');
    lines.push(`Bracket Choices: (${question.fibBracket.join(', ')})`);
  }

  lines.push('');
  lines.push(`Required KSEAB Scheme of Evaluation (${question.marks}M): ${rubric}`);
  return lines.join('\n');
}

export function buildKseabPrompt(question: MathQuestion, chapterTitle: string): string {
  return buildSolvablePrompt(toSolvableFromMath(question, chapterTitle));
}

export function buildKseabLatexPrompt(question: MathQuestion, chapterTitle: string): string {
  return buildSolvableLatexPrompt(toSolvableFromMath(question, chapterTitle));
}

export function getExternalAiUrls(prompt: string) {
  const encoded = encodeURIComponent(prompt);
  return {
    googleAiMode: `https://www.google.com/search?udm=50&q=${encoded}`,
    chatgpt: `https://chatgpt.com/?q=${encoded}`,
    gemini: 'https://gemini.google.com/app',
  };
}
