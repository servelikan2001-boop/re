// Модели предметной области по ТЗ хакатона «Код Кузбасса».
// Контракт данных: сейчас фикстуры, реальные данные и localStorage — зона второго разработчика.

export type WeekDay =
  | "Понедельник"
  | "Вторник"
  | "Среда"
  | "Четверг"
  | "Пятница"
  | "Суббота";

export type Subject = {
  id: string;
  name: string;
};

export type Lesson = {
  id: string;
  subjectId: Subject["id"];
  day: WeekDay;
  time: string; // "08:30–09:15"
  room?: string;
};

export type Homework = {
  id: string;
  title: string;
  done: boolean;
  subjectId?: Subject["id"];
};

export type SubjectGrade = {
  subjectId: Subject["id"];
  scores: number[]; // оценки по предмету
  points?: number; // баллы, если макет показывает баллы
};

export type StudentProfile = {
  fullName: string; // "Вершинин Глеб Алексеевич"
  className: string; // "9 «В»"
  group?: string; // учебная группа, если вместо класса
  school?: string;
  homeroomTeacher?: string;
  email?: string;
  parentPhone?: string;
};

export type JournalData = {
  profile: StudentProfile;
  subjects: Subject[];
  lessons: Lesson[];
  homework: Homework[];
  grades: SubjectGrade[];
};