import type { CSSProperties, Metadata } from "react";
import { HomeworkFormModal } from "@/components/homework/homework-form-modal/homework-form-modal";
import { AppShell } from "@/components/layout/app-shell/app-shell";
import { TaskDrawer } from "@/components/statistics/task-drawer/task-drawer";
import { Checkbox } from "@/components/ui/checkbox/checkbox";
import { cn } from "@/lib/cn";
import { HOMEWORK_SORTS, HOMEWORK_SUBJECTS, homeworkTasks } from "@/mocks/homework";
import { journalData } from "@/mocks/journal";
import type { HomeworkStatusKey, HomeworkTask } from "@/types/homework";
import type { UrgentTaskTone } from "@/types/statistics";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Домашние задания",
};

const [lastName, firstName] = journalData.profile.fullName.split(" ");
const initials = `${lastName[0]}${firstName[0]}`;

const PILL: Record<UrgentTaskTone, { label: string; className: string }> = {
  done: { label: "Готово", className: styles.pillDone },
  upcoming: { label: "Ожидает", className: styles.pillUpcoming },
  today: { label: "Сегодня", className: styles.pillToday },
  overdue: { label: "Просрочено", className: styles.pillOverdue },
};

const STATUS_RANK: Record<UrgentTaskTone, number> = {
  overdue: 0,
  today: 1,
  upcoming: 2,
  done: 3,
};

const TABS: { key: HomeworkStatusKey; label: string; count: number }[] = [
  { key: "all", label: "Все", count: homeworkTasks.length },
  { key: "active", label: "Активные", count: homeworkTasks.filter((t) => !t.done).length },
  { key: "today", label: "Сегодня", count: homeworkTasks.filter((t) => t.tone === "today").length },
  {
    key: "overdue",
    label: "Просрочено",
    count: homeworkTasks.filter((t) => t.tone === "overdue").length,
  },
  { key: "done", label: "Готово", count: homeworkTasks.filter((t) => t.done).length },
];

function orderMap(sorted: HomeworkTask[]): Record<string, number> {
  return Object.fromEntries(sorted.map((task, index) => [task.id, index]));
}

const byDue = orderMap([...homeworkTasks].sort((a, b) => a.dueSort - b.dueSort));
const bySubject = orderMap(
  [...homeworkTasks].sort((a, b) => a.subject.localeCompare(b.subject, "ru")),
);
const byStatus = orderMap(
  [...homeworkTasks].sort((a, b) => STATUS_RANK[a.tone] - STATUS_RANK[b.tone]),
);
const byNew = orderMap([...homeworkTasks].sort((a, b) => b.addedSort - a.addedSort));

export default function HomeworkPage() {
  return (
    <AppShell active="homework" initials={initials}>
      <div className={styles.page}>
        <div className={styles.toolbar}>
          <div className={styles.search}>
            <span className={styles.searchIcon} aria-hidden>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
            </span>
            <label className="sr-only" htmlFor="hw-search">
              Поиск заданий
            </label>
            {/* logic: живой поиск по названию и предмету */}
            <input
              id="hw-search"
              type="search"
              className={styles.searchInput}
              placeholder="Поиск заданий"
            />
          </div>

          <details className={styles.dropdown}>
            <summary className={styles.chip}>
              Все предметы
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />
              </svg>
            </summary>
            <div className={styles.dropPanel}>
              <label className={styles.dropOption}>
                <input
                  type="radio"
                  name="hw-subject"
                  id="hw-subject-all"
                  className={styles.radio}
                  defaultChecked
                />
                <span>Все предметы</span>
              </label>
              {HOMEWORK_SUBJECTS.map((subject, index) => (
                <label key={subject} className={styles.dropOption}>
                  <input
                    type="radio"
                    name="hw-subject"
                    id={`hw-subject-${index}`}
                    className={styles.radio}
                  />
                  <span>{subject}</span>
                </label>
              ))}
            </div>
          </details>

          <details className={styles.dropdown}>
            <summary className={styles.chip}>
              По сроку
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M4 7h16" />
                <path d="M7 12h10" />
                <path d="M10 17h4" />
              </svg>
            </summary>
            <div className={cn(styles.dropPanel, styles.dropPanelRight)}>
              {HOMEWORK_SORTS.map((sort) => (
                <label key={sort.key} className={styles.dropOption}>
                  <input
                    type="radio"
                    name="hw-sort"
                    id={`hw-sort-${sort.key}`}
                    className={styles.radio}
                    defaultChecked={sort.key === "due"}
                  />
                  <span>{sort.label}</span>
                </label>
              ))}
            </div>
          </details>

          <label htmlFor="hw-add-toggle" className={styles.add}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Добавить
          </label>
        </div>

        <div className={styles.tabs} role="radiogroup" aria-label="Фильтр по статусу">
          {TABS.map((tab) => (
            <label key={tab.key} className={styles.tab}>
              <input
                type="radio"
                name="hw-status"
                id={`hw-status-${tab.key}`}
                className={styles.radio}
                defaultChecked={tab.key === "all"}
              />
              <span className={styles.tabPill}>
                {tab.label}
                <span className={styles.tabCount}>{tab.count}</span>
              </span>
            </label>
          ))}
        </div>

        <ul className={styles.list}>
          {homeworkTasks.map((task) => (
            <li
              key={task.id}
              className={styles.card}
              data-tone={task.tone}
              data-active={task.done ? "false" : "true"}
              data-subject={task.subject}
              style={
                {
                  order: byDue[task.id],
                  "--order-subject": bySubject[task.id],
                  "--order-status": byStatus[task.id],
                  "--order-new": byNew[task.id],
                } as CSSProperties
              }
            >
              {/* logic: отметка выполнения и сохранение в localStorage */}
              <Checkbox
                id={`hw-check-${task.id}`}
                name={`hw-check-${task.id}`}
                label={task.title}
                hideLabel
                defaultChecked={task.done}
                className={styles.cardCheck}
              />
              <label htmlFor={`hw-drawer-${task.id}`} className={styles.cardOpen}>
                <span className={styles.cardTitle}>{task.title}</span>
                <span className={styles.cardMeta}>
                  <span>{task.subject}</span>
                  <span>{task.dueLabel}</span>
                </span>
                <span className={cn(styles.cardPill, PILL[task.tone].className)}>
                  {PILL[task.tone].label}
                </span>
              </label>
            </li>
          ))}
        </ul>

        <p className={styles.empty}>По выбранному предмету заданий нет.</p>

        {homeworkTasks.map((task) => (
          <TaskDrawer key={task.id} task={task} toggleId={`hw-drawer-${task.id}`} />
        ))}

        <HomeworkFormModal mode="create" toggleId="hw-add-toggle" />
      </div>
    </AppShell>
  );
}
