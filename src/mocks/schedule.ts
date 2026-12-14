import type { ScheduleData } from "@/types/schedule";

// Расписание из макета: неделя 7–12 декабря 2026, шесть дней, семь уроков.
export const scheduleData: ScheduleData = {
  subjects: [
    { key: "algebra", name: "Алгебра", room: "305" },
    { key: "literature", name: "Литература", room: "201" },
    { key: "physics", name: "Физика", room: "412" },
    { key: "english", name: "Английский", room: "203" },
    { key: "history", name: "История", room: "301" },
    { key: "informatics", name: "Информатика", room: "101" },
    { key: "pe", name: "Физкультура", room: "зал" },
  ],
  slots: [
    { index: 1, start: "8:30", end: "9:10" },
    { index: 2, start: "9:20", end: "10:00" },
    { index: 3, start: "10:20", end: "11:00" },
    { index: 4, start: "11:20", end: "12:00" },
    { index: 5, start: "12:10", end: "12:50" },
    { index: 6, start: "13:00", end: "13:40" },
    { index: 7, start: "13:45", end: "14:25" },
  ],
  defaultWeek: 1,
  weeks: [
    {
      id: "w-1",
      label: "30 ноя - 5 дек 2026",
      days: [
        { short: "Пн", date: "30 ноя", full: "Понедельник, 30 ноября" },
        { short: "Вт", date: "1 дек", full: "Вторник, 1 декабря" },
        { short: "Ср", date: "2 дек", full: "Среда, 2 декабря" },
        { short: "Чт", date: "3 дек", full: "Четверг, 3 декабря" },
        { short: "Пт", date: "4 дек", full: "Пятница, 4 декабря" },
        { short: "Сб", date: "5 дек", full: "Суббота, 5 декабря" },
      ],
      grid: [
        ["algebra", "algebra", "algebra", "algebra", "algebra", "algebra"],
        ["literature", "literature", "literature", "literature", "literature", "literature"],
        ["physics", "physics", "physics", "physics", null, "physics"],
        ["english", "english", "english", "english", "english", "english"],
        ["history", "history", "history", "history", "history", "history"],
        ["informatics", null, "informatics", null, "informatics", "informatics"],
        ["pe", "pe", null, null, "pe", null],
      ],
    },
    {
      id: "w0",
      label: "7 дек - 12 дек 2026",
      days: [
        { short: "Пн", date: "7 дек", full: "Понедельник, 7 декабря" },
        { short: "Вт", date: "8 дек", full: "Вторник, 8 декабря" },
        { short: "Ср", date: "9 дек", full: "Среда, 9 декабря" },
        { short: "Чт", date: "10 дек", full: "Четверг, 10 декабря" },
        { short: "Пт", date: "11 дек", full: "Пятница, 11 декабря" },
        { short: "Сб", date: "12 дек", full: "Суббота, 12 декабря" },
      ],
      grid: [
        ["algebra", "algebra", "algebra", "algebra", "algebra", "algebra"],
        ["literature", "literature", "literature", "literature", "literature", "literature"],
        ["physics", "physics", "physics", "physics", "physics", "physics"],
        ["english", "english", "english", "english", "english", "english"],
        ["history", "history", "history", null, "history", "history"],
        ["informatics", "informatics", null, null, "informatics", "informatics"],
        ["pe", null, null, null, "pe", "pe"],
      ],
    },
    {
      id: "w1",
      label: "14 дек - 19 дек 2026",
      days: [
        { short: "Пн", date: "14 дек", full: "Понедельник, 14 декабря" },
        { short: "Вт", date: "15 дек", full: "Вторник, 15 декабря" },
        { short: "Ср", date: "16 дек", full: "Среда, 16 декабря" },
        { short: "Чт", date: "17 дек", full: "Четверг, 17 декабря" },
        { short: "Пт", date: "18 дек", full: "Пятница, 18 декабря" },
        { short: "Сб", date: "19 дек", full: "Суббота, 19 декабря" },
      ],
      grid: [
        ["algebra", "algebra", "algebra", "algebra", "algebra", "algebra"],
        ["literature", "literature", "literature", null, "literature", "literature"],
        ["physics", "physics", "physics", "physics", "physics", "physics"],
        ["english", "english", null, "english", "english", "english"],
        ["history", "history", "history", "history", "history", "history"],
        ["informatics", "informatics", null, "informatics", "informatics", null],
        ["pe", "pe", null, null, "pe", "pe"],
      ],
    },
  ],
};