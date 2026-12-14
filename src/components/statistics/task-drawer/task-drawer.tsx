import { HomeworkFormModal } from "@/components/homework/homework-form-modal/homework-form-modal";
import { Button } from "@/components/ui/button/button";
import { cn } from "@/lib/cn";
import type { UrgentTask, UrgentTaskTone } from "@/types/statistics";
import styles from "./task-drawer.module.css";

const STATUS_LABEL: Record<UrgentTaskTone, string> = {
  overdue: "Просрочено",
  today: "Сегодня",
  upcoming: "В сроке",
  done: "Выполнено",
};

type TaskDrawerProps = {
  task: UrgentTask;
  toggleId: string;
};

export function TaskDrawer({ task, toggleId }: TaskDrawerProps) {
  const editToggleId = `${toggleId}-edit`;

  return (
    <>
      {/* Открытие/закрытие без JS: чекбокс + label.
          logic: позже заменяется на состояние и обработку Escape вторым разработчиком */}
      <input type="checkbox" id={toggleId} className={styles.toggle} />
      <aside className={styles.drawer} aria-label={`Задание: ${task.title}`}>
        <label htmlFor={toggleId} className={styles.scrim} aria-hidden />
        <div
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${toggleId}-title`}
        >
          <header className={styles.head}>
            <h2 id={`${toggleId}-title`} className="h3">
              {task.subject}
            </h2>
            <span className={cn(styles.status, "h3", styles[task.tone])}>
              {STATUS_LABEL[task.tone]}
            </span>
            <label htmlFor={toggleId} className={styles.close} aria-label="Закрыть">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M6 6l12 12" />
                <path d="M18 6L6 18" />
              </svg>
            </label>
          </header>

          <ul className={styles.facts}>
            <li>{task.title}</li>
            <li>Срок сдачи - {task.dueFull}</li>
            <li>Учитель - {task.teacher}</li>
            <li>Добавлено {task.added}</li>
          </ul>

          <p className={cn(styles.description, "body")}>{task.description}</p>

          <div className={styles.actions}>
            {/* logic: отметить выполненным и сохранить в localStorage */}
            <Button variant="primary" size="lg" className={styles.actionFull}>
              Отметить выполненным
            </Button>
            {/* logic: перенос срока сдачи на следующий день */}
            <Button variant="neutral" size="lg" className={styles.actionFull}>
              Перенести на завтра
            </Button>
            <div className={styles.actionRow}>
              <label htmlFor={editToggleId} className={styles.editTrigger}>
                Изменить
              </label>
              {/* logic: удаление задания */}
              <Button variant="danger" size="md">
                Удалить
              </Button>
            </div>
          </div>

          <footer className={cn(styles.footer, "small")}>© 2026 ИМИ. Веб-студия ИМИ.</footer>
        </div>
      </aside>

      <HomeworkFormModal mode="edit" toggleId={editToggleId} task={task} />
    </>
  );
}
