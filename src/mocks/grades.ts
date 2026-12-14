import type {
  GradeEntry,
  GradeTrend,
  GradeValue,
  GradesPeriod,
  GradesSummary,
  SubjectRow,
} from "@/types/grades";

const BASE = ["Ответ на уроке", "Самостоятельная работа", "Домашняя работа", "Контрольная работа", "Тест"];
const LAB = ["Лабораторная работа", "Ответ на уроке", "Самостоятельная работа", "Тест", "Домашняя работа"];
const ORAL = ["Ответ на уроке", "Сочинение", "Домашняя работа", "Тест", "Контрольная работа"];
const SPORT = ["Норматив", "Техника выполнения", "Норматив", "Тест", "Норматив"];

const SUBJECTS = [
  { key: "algebra", subject: "Алгебра", teacher: "Петрова А. В.", kinds: BASE },
  { key: "geometry", subject: "Геометрия", teacher: "Петрова А. В.", kinds: BASE },
  { key: "physics", subject: "Физика", teacher: "Иванов С. П.", kinds: LAB },
  { key: "chemistry", subject: "Химия", teacher: "Волкова Н. С.", kinds: LAB },
  { key: "literature", subject: "Литература", teacher: "Сидорова М. И.", kinds: ORAL },
  { key: "history", subject: "История", teacher: "Белова Е. Н.", kinds: ORAL },
  { key: "english", subject: "Английский", teacher: "Орлова Т. И.", kinds: ORAL },
  { key: "informatics", subject: "Информатика", teacher: "Кузнецов Д. А.", kinds: BASE },
  { key: "pe", subject: "Физкультура", teacher: "Смирнов П. К.", kinds: SPORT },
  { key: "geography", subject: "География", teacher: "Морозов И. В.", kinds: ORAL },
];

// Оценки из макета: вторая четверть совпадает с PNG один в один.
const Q1: GradeValue[][] = [
  [4, 3, 4, 4],
  [5, 4, 5],
  [4, 3, 4, 5],
  [4, 5, 4],
  [5, 5, 5, 5],
  [3, 4, 3],
  [3, 4, 3, 4],
  [5, 5, 5, 5],
  [5, 5],
  [4, 5],
];

const Q2: GradeValue[][] = [
  [4, 5, 4, 5, 5],
  [5, 4, 5],
  [4, 3, 4, 5],
  [4, 5, 4],
  [5, 5, 4, 5],
  [3, 4, 3],
  [4, 4, 5, 4],
  [5, 5, 5, 5, 5],
  [5, 5],
  [4, 5],
];

const MONTHS = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
const DAY = 86400000;

function entries(
  marks: GradeValue[],
  startISO: string,
  span: number,
  kinds: string[],
  seed: number,
): GradeEntry[] {
  const start = new Date(startISO).getTime();

  return marks.map((value, index) => {
    const offset = Math.round(((index + 1) / (marks.length + 1)) * span);
    const date = new Date(start + offset * DAY);

    return {
      value,
      date: `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]}`,
      kind: kinds[(seed + index) % kinds.length],
    };
  });
}

function mean(list: GradeEntry[]): number {
  return list.reduce((sum, item) => sum + item.value, 0) / list.length;
}

function trendOf(current: number, previous: number | null): GradeTrend {
  if (previous === null) return "flat";
  if (current - previous > 0.049) return "up";
  if (previous - current > 0.049) return "down";
  return "flat";
}

function buildRows(
  marks: GradeValue[][],
  startISO: string,
  span: number,
  previous: number[] | null,
): SubjectRow[] {
  return SUBJECTS.map((subject, index) => {
    const grades = entries(marks[index], startISO, span, subject.kinds, index);
    const average = mean(grades);
    const prev = previous ? previous[index] : null;

    return {
      key: subject.key,
      subject: subject.subject,
      teacher: subject.teacher,
      grades,
      average,
      trend: trendOf(average, prev),
      delta: prev === null ? 0 : average - prev,
    };
  });
}

function summarize(
  rows: SubjectRow[],
  previousAverage: number | null,
  caption: string,
): GradesSummary {
  const all = rows.flatMap((row) => row.grades);
  const average = mean(all);
  const best = rows.reduce((top, row) => (row.average > top.average ? row : top), rows[0]);

  return {
    average,
    count: all.length,
    delta: previousAverage === null ? null : average - previousAverage,
    caption,
    best: { subject: best.subject, average: best.average },
  };
}

const q1Rows = buildRows(Q1, "2026-09-01", 54, null);
const q1Averages = q1Rows.map((row) => row.average);
const q1Summary = summarize(q1Rows, null, "Средний балл за 1 четверть");

const q2Rows = buildRows(Q2, "2026-11-05", 52, q1Averages);
const q2Summary = summarize(q2Rows, q1Summary.average, "Средний балл к 1 четверти");

const yearRows: SubjectRow[] = SUBJECTS.map((subject, index) => {
  const grades = [...q1Rows[index].grades, ...q2Rows[index].grades];
  const average = mean(grades);

  return {
    key: subject.key,
    subject: subject.subject,
    teacher: subject.teacher,
    grades,
    average,
    trend: trendOf(q2Rows[index].average, q1Averages[index]),
    delta: q2Rows[index].average - q1Averages[index],
  };
});

export const DEFAULT_PERIOD = 1;

export const gradesPeriods: GradesPeriod[] = [
  {
    id: "q1",
    label: "1 четверть",
    range: "1 сен — 25 окт 2026",
    empty: false,
    summary: q1Summary,
    rows: q1Rows,
  },
  {
    id: "q2",
    label: "2 четверть",
    range: "5 ноя — 27 дек 2026",
    empty: false,
    summary: q2Summary,
    rows: q2Rows,
  },
  {
    id: "q3",
    label: "3 четверть",
    range: "12 янв — 20 мар 2027",
    empty: true,
    emptyTitle: "3 четверть ещё не началась",
    emptyNote: "Оценки появятся после 12 января 2027.",
    summary: null,
    rows: [],
  },
  {
    id: "q4",
    label: "4 четверть",
    range: "6 апр — 25 мая 2027",
    empty: true,
    emptyTitle: "4 четверть ещё не началась",
    emptyNote: "Оценки появятся после 6 апреля 2027.",
    summary: null,
    rows: [],
  },
  {
    id: "year",
    label: "Учебный год",
    range: "1 сен 2026 — 25 мая 2027",
    empty: false,
    summary: summarize(yearRows, null, "Средний балл за учебный год"),
    rows: yearRows,
  },
];