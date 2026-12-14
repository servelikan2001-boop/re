import type { JournalData, WeekDay } from "@/types/journal";

export const WEEK_DAYS: WeekDay[] = [
  "Понедельник",
  "Вторник",
  "Среда",
  "Четверг",
  "Пятница",
  "Суббота",
];

// Вымышленные данные одного ученика — требование ТЗ.
export const journalData: JournalData = {
    profile: {
    fullName: "Вершинин Глеб Алексеевич",
    className: "9 «В»",
    school: "Школа №51, Кемерово",
    homeroomTeacher: "Петрова А. В.",
    email: "glebversinin374@gmail.com",
    parentPhone: "+7 (900) 123-45-67",
  },
  subjects: [
    { id: "math", name: "Математика" },
    { id: "russian", name: "Русский язык" },
    { id: "literature", name: "Литература" },
    { id: "physics", name: "Физика" },
    { id: "history", name: "История" },
    { id: "informatics", name: "Информатика" },
  ],
  lessons: [
    { id: "l01", subjectId: "math", day: "Понедельник", time: "08:30–09:15", room: "204" },
    { id: "l02", subjectId: "russian", day: "Понедельник", time: "09:25–10:10", room: "112" },
    { id: "l03", subjectId: "history", day: "Понедельник", time: "10:30–11:15", room: "305" },
    { id: "l04", subjectId: "informatics", day: "Понедельник", time: "11:35–12:20", room: "208" },
    { id: "l05", subjectId: "physics", day: "Вторник", time: "08:30–09:15", room: "301" },
    { id: "l06", subjectId: "math", day: "Вторник", time: "09:25–10:10", room: "204" },
    { id: "l07", subjectId: "literature", day: "Вторник", time: "10:30–11:15", room: "112" },
    { id: "l08", subjectId: "russian", day: "Среда", time: "08:30–09:15", room: "112" },
    { id: "l09", subjectId: "math", day: "Среда", time: "09:25–10:10", room: "204" },
    { id: "l10", subjectId: "history", day: "Среда", time: "10:30–11:15", room: "305" },
    { id: "l11", subjectId: "physics", day: "Четверг", time: "08:30–09:15", room: "301" },
    { id: "l12", subjectId: "informatics", day: "Четверг", time: "09:25–10:10", room: "208" },
    { id: "l13", subjectId: "literature", day: "Четверг", time: "10:30–11:15", room: "112" },
    { id: "l14", subjectId: "math", day: "Пятница", time: "08:30–09:15", room: "204" },
    { id: "l15", subjectId: "russian", day: "Пятница", time: "09:25–10:10", room: "112" },
    { id: "l16", subjectId: "history", day: "Пятница", time: "10:30–11:15", room: "305" },
  ],
  homework: [
    { id: "h1", subjectId: "math", title: "№ 412, 415 — квадратные уравнения", done: false },
    { id: "h2", subjectId: "russian", title: "Упр. 268, правила на стр. 112", done: false },
    { id: "h3", subjectId: "literature", title: "Прочитать «Мцыри», письменный ответ", done: true },
    { id: "h4", subjectId: "physics", title: "Задачи 18.2–18.4", done: false },
    { id: "h5", subjectId: "history", title: "Контурные карты: торговые пути XVI века", done: true },
  ],
  grades: [
    { subjectId: "math", scores: [5, 4, 3, 5, 4], points: 78 },
    { subjectId: "russian", scores: [4, 4, 5, 3], points: 71 },
    { subjectId: "literature", scores: [5, 5, 4, 5], points: 88 },
    { subjectId: "physics", scores: [4, 3, 4, 4], points: 66 },
    { subjectId: "history", scores: [5, 4, 5], points: 82 },
    { subjectId: "informatics", scores: [5, 5, 5, 4], points: 93 },
  ],
};