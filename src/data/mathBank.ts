import { MathChapter, MathQuestion, PaperCode } from '../types';
import { MATH_QUESTIONS_CH_1_TO_4 } from './mathChapters1to4';
import { MATH_QUESTIONS_CH_5_TO_7 } from './mathChapters5to7';
import { MATH_QUESTIONS_CH_8_TO_13 } from './mathChapters8to13';

export const PAPER_CODES: { code: PaperCode; label: string }[] = [
  { code: 'M1-25', label: 'Model Paper 1 (2025–26)' },
  { code: 'M2-25', label: 'Model Paper 2 (2025–26)' },
  { code: 'M3-25', label: 'Model Paper 3 (2025–26)' },
  { code: 'M1-26', label: 'Model Paper 1 (2026–27)' },
  { code: 'M2-26', label: 'Model Paper 2 (2026–27)' },
  { code: 'M3-26', label: 'Model Paper 3 (2026–27)' },
  { code: 'M4-26', label: 'Model Paper 4 (2026–27)' },
  { code: 'M5-26', label: 'Model Paper 5 (2026–27)' },
];

export const MATH_CHAPTERS: MathChapter[] = [
  {
    id: 1,
    title: 'Relations and Functions',
    topics: [
      { id: '1.1', number: '1.1', title: 'Types of Relations and Equivalence Relations', chapterId: 1 },
      { id: '1.2', number: '1.2', title: 'Types of Functions (One-One, Onto, Bijective) and Invertible Functions', chapterId: 1 },
    ],
  },
  {
    id: 2,
    title: 'Inverse Trigonometric Functions',
    topics: [
      { id: '2.1', number: '2.1', title: 'Domain, Range, Principal Value Branch and Graphs', chapterId: 2 },
      { id: '2.2', number: '2.2', title: 'Principal Values, Simplest Form and Proofs', chapterId: 2 },
    ],
  },
  {
    id: 3,
    title: 'Matrices',
    topics: [
      { id: '3.1', number: '3.1', title: 'Order, Types of Matrices and Matrix Operations', chapterId: 3 },
      { id: '3.2', number: '3.2', title: 'Transpose, Symmetric, Skew-Symmetric and Invertible Matrices', chapterId: 3 },
    ],
  },
  {
    id: 4,
    title: 'Determinants',
    topics: [
      { id: '4.1', number: '4.1', title: 'Evaluation and Properties of Determinants', chapterId: 4 },
      { id: '4.2', number: '4.2', title: 'Area of Triangle and Equation of Line Using Determinants', chapterId: 4 },
      { id: '4.3', number: '4.3', title: 'Solving System of Linear Equations by Matrix Method', chapterId: 4 },
      { id: '4.4', number: '4.4', title: 'Matrix Equation and Inverse of a 2 × 2 Matrix', chapterId: 4 },
    ],
  },
  {
    id: 5,
    title: 'Continuity and Differentiability',
    topics: [
      { id: '5.1', number: '5.1', title: 'Continuity and Differentiability Concepts', chapterId: 5 },
      { id: '5.2', number: '5.2', title: 'Chain Rule, Implicit, Inverse Trigonometric, Logarithmic & Parametric Differentiation', chapterId: 5 },
      { id: '5.3', number: '5.3', title: 'Second Order Derivatives', chapterId: 5 },
    ],
  },
  {
    id: 6,
    title: 'Application of Derivatives',
    topics: [
      { id: '6.1', number: '6.1', title: 'Rate of Change of Quantities', chapterId: 6 },
      { id: '6.2', number: '6.2', title: 'Increasing and Decreasing Functions', chapterId: 6 },
      { id: '6.3', number: '6.3', title: 'Maxima and Minima', chapterId: 6 },
    ],
  },
  {
    id: 7,
    title: 'Integrals',
    topics: [
      { id: '7.1', number: '7.1', title: 'Indefinite Integrals (Standard Forms, Substitution, Partial Fractions & By Parts)', chapterId: 7 },
      { id: '7.2', number: '7.2', title: 'Integrals of Some Particular Functions (Derivations & Applications)', chapterId: 7 },
      { id: '7.3', number: '7.3', title: 'Definite Integrals and Properties of Definite Integrals', chapterId: 7 },
    ],
  },
  {
    id: 8,
    title: 'Application of Integrals',
    topics: [
      { id: '8.1', number: '8.1', title: 'Area Under Simple Curves', chapterId: 8 },
    ],
  },
  {
    id: 9,
    title: 'Differential Equations',
    topics: [
      { id: '9.1', number: '9.1', title: 'Order, Degree, General & Particular Solutions', chapterId: 9 },
      { id: '9.2', number: '9.2', title: 'Variable Separable Differential Equations', chapterId: 9 },
      { id: '9.3', number: '9.3', title: 'Linear Differential Equations', chapterId: 9 },
    ],
  },
  {
    id: 10,
    title: 'Vector Algebra',
    topics: [
      { id: '10.1', number: '10.1', title: 'Basic Concepts, Vector Addition, Collinearity & Section Formula', chapterId: 10 },
      { id: '10.2', number: '10.2', title: 'Dot Product (Scalar Product) and Cross Product (Vector Product)', chapterId: 10 },
    ],
  },
  {
    id: 11,
    title: 'Three Dimensional Geometry',
    topics: [
      { id: '11.1', number: '11.1', title: 'Direction Cosines and Direction Ratios', chapterId: 11 },
      { id: '11.2', number: '11.2', title: 'Equation of a Line in Space, Angle and Shortest Distance Between Lines', chapterId: 11 },
    ],
  },
  {
    id: 12,
    title: 'Linear Programming',
    topics: [
      { id: '12.1', number: '12.1', title: 'Graphical Method of Solving Linear Programming Problems', chapterId: 12 },
    ],
  },
  {
    id: 13,
    title: 'Probability',
    topics: [
      { id: '13.1', number: '13.1', title: 'Conditional Probability, Multiplication Theorem & Independent Events', chapterId: 13 },
      { id: '13.2', number: '13.2', title: "Bayes' Theorem", chapterId: 13 },
    ],
  },
];

export const ALL_MATH_QUESTIONS: MathQuestion[] = [
  ...MATH_QUESTIONS_CH_1_TO_4,
  ...MATH_QUESTIONS_CH_5_TO_7,
  ...MATH_QUESTIONS_CH_8_TO_13,
];
