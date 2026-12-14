// Модели страницы «Успеваемость». Данные — фикстуры, реальные подставляет второй разработчик.
export type GradeValue = 2 | 3 | 4 | 5;

export type GradeEntry = {
  value: GradeValue;
  date: string; // "12 дек"
  kind: string; // "Контрольная работа"
};

export type GradeTrend = "up" | "down" | "flat";

export type SubjectRow = {
  key: string;
  subject: string;
  teacher: string;
  grades: GradeEntry[];
  average: number;
  trend: GradeTrend;
  delta: number;
};

export type GradesSummary = {
  average: number;
  count: number;
  delta: number | null;
  caption: string;
  best: { subject: string; average: number } | null;
};

export type GradesPeriod = {
  id: string;
  label: string; // "2 четверть"
  range: string; // "5 ноя — 27 дек 2026"
  empty: boolean;
  emptyTitle?: string;
  emptyNote?: string;
  summary: GradesSummary | null;
  rows: SubjectRow[];
};