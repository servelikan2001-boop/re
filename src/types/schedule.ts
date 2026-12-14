// Модели страницы «Расписание». Данные — фикстуры, реальные подставляет второй разработчик.
export type ScheduleSubjectKey =
  | "algebra"
  | "literature"
  | "physics"
  | "english"
  | "history"
  | "informatics"
  | "pe";

export type ScheduleSubject = {
  key: ScheduleSubjectKey;
  name: string;
  room: string;
};

export type ScheduleSlot = {
  index: number;
  start: string;
  end: string;
};

export type ScheduleDay = {
  short: string; // "Пн"
  date: string; // "7 дек"
  full: string; // "Понедельник, 7 декабря"
};

export type ScheduleWeek = {
  id: string;
  label: string; // "7 дек - 12 дек 2026"
  days: ScheduleDay[];
  grid: (ScheduleSubjectKey | null)[][]; // [номер урока][день], null — урока нет
};

export type ScheduleData = {
  subjects: ScheduleSubject[];
  slots: ScheduleSlot[];
  weeks: ScheduleWeek[];
  defaultWeek: number;
};