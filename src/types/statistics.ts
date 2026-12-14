// Модели главной страницы («Статистика») и карточек заданий по макету.

export type TodayLesson = {
  time: string;
  subject: string;
  room: string;
};

export type UrgentTaskTone = "overdue" | "today" | "upcoming" | "done";

export type UrgentTask = {
  id: string;
  subject: string;
  title: string;
  dueLabel: string;
  dueFull: string;
  dueISO: string;
  teacher: string;
  added: string;
  description: string;
  tone: UrgentTaskTone;
  done: boolean;
};

export type ChartPoint = {
  label: string;
  value: number;
  current?: boolean;
};

export type StatisticsData = {
  today: TodayLesson[];
  urgent: UrgentTask[];
  chart: ChartPoint[];
  average: number;
};