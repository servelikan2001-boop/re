import { cn } from "@/lib/cn";
import type { SubjectRow } from "@/types/grades";
import styles from "./subject-drawer.module.css";

type SubjectDrawerProps = {
  row: SubjectRow;
  toggleId: string;
  periodLabel: string;
  periodRange: string;
};

function scoreClass(value: number): string {
  if (value >= 4.5) return styles.scoreHigh;
  if (value >= 4) return styles.scoreMid;
  return styles.scoreLow;
}

function trendText(row: SubjectRow): string {
  if (row.trend === "flat") return "Без изменений";
  const value = Math.abs(row.delta).toFixed(1);
  return row.trend === "up" ? `Рост на ${value}` : `Снижение на ${value}`;
}

export function SubjectDrawer({ row, toggleId, periodLabel, periodRange }: SubjectDrawerProps) {
  return (
    <>
      {/* Открытие/закрытие без JS: чекбокс + label.
          logic: позже заменяется на состояние и обработку Escape вторым разработчиком */}
      <input type="checkbox" id={toggleId} className={styles.toggle} />
      <aside className={styles.drawer} aria-label={`Предмет: ${row.subject}`}>
        <label htmlFor={toggleId} className={styles.scrim} aria-hidden />
        <div
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${toggleId}-title`}
        >
          <header className={styles.head}>
            <h2 id={`${toggleId}-title`} className="h3">
              {row.subject}
            </h2>
            <span className={cn(styles.score, scoreClass(row.average))}>
              {row.average.toFixed(1)}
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

          <p className={cn(styles.period, "caption")}>
            {periodLabel} - {periodRange}
          </p>

          <ul className={styles.facts}>
            <li>Учитель - {row.teacher}</li>
            <li>Оценок получено - {row.grades.length}</li>
            <li>Средний балл - {row.average.toFixed(1)}</li>
            <li>Динамика - {trendText(row)}</li>
          </ul>

          <h3 className={cn(styles.listTitle, "h3")}>Все оценки</h3>
          <ul className={styles.list}>
            {row.grades.map((grade, index) => (
              <li key={`${grade.date}-${index}`} className={styles.item}>
                <span className={cn(styles.badge, styles[`g${grade.value}`])}>{grade.value}</span>
                <span className={styles.kind}>{grade.kind}</span>
                <span className={styles.date}>{grade.date}</span>
              </li>
            ))}
          </ul>

          <a className={styles.link} href="/homework">
            Домашние задания
            <span aria-hidden>→</span>
          </a>

          <footer className={cn(styles.footer, "small")}>© 2026 ИМИ. Веб-студия ИМИ.</footer>
        </div>
      </aside>
    </>
  );
}
