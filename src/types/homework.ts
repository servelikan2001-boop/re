import type { UrgentTask } from "@/types/statistics";

export type HomeworkTask = UrgentTask & {
  dueSort: number;
  addedSort: number;
};

export type HomeworkStatusKey = "all" | "active" | "today" | "overdue" | "done";

export type HomeworkSortKey = "due" | "subject" | "status" | "new";