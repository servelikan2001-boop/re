import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell/app-shell";
import { TaskDrawer } from "@/components/statistics/task-drawer/task-drawer";
import { Checkbox } from "@/components/ui/checkbox/checkbox";
import { cn } from "@/lib/cn";
import { journalData } from "@/mocks/journal";
import { statisticsData } from "@/mocks/statistics";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Статистика",
};

const [lastName, firstName] = journalData.profile.fullName.split(" ");
const initials = `${firstName[0]}${lastName[0]}`;

const GRID_LINES = [0, 25, 50, 75, 100];
const Y_LABELS = [5, 4, 3, 2];

export default function StatisticsPage() {
  return (
    <AppShell active="statistics" initials={initials}>
      <h1 className={cn(styles.title, "h1")}>Привет, {firstName}!</h1>
      <p className={styles.subtitle}>Здесь собрана статистика</p>

      <div className={styles.row1}>
        <section className={styles.card} aria-labelledby="today-title">
          <h2 id="today-title" className={cn(styles.todayTitle, "h3")}>
            Сегодня
          </h2>
          <div className={styles.todayBox}>
            <ul>
              {statisticsData.today.map((lesson) => (
                <li key={`${lesson.time}-${lesson.subject}`} className={styles.todayRow}>
                  <span className={styles.todayTime}>{lesson.time}</span>
                  <span className={styles.todaySubject}>{lesson.subject}</span>
                  <span className={styles.todayRoom}>{lesson.room}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.card} aria-labelledby="urgent-title">
          <div className={styles.urgentHead}>
            <h2 id="urgent-title" className="h3">
              Срочные задания
            </h2>
            <a className={styles.urgentLink} href="/homework">
              все задания
            </a>
          </div>
          <ul className={styles.urgentList}>
            {statisticsData.urgent.map((task) => (
              <li key={task.id} className={styles.task}>
                <label htmlFor={`drawer-${task.id}`} className={styles.taskOpen}>
                  <span className={styles.taskSubject}>{task.subject}</span>
                  <span className={styles.taskTitle}>{task.title}</span>
                  <span className={cn(styles.taskDue, styles[task.tone])}>{task.dueLabel}</span>
                </label>
                {/* logic: отметка выполнения задания, сохранение в localStorage */}
                <Checkbox
                  id={`task-${task.id}`}
                  name={`task-${task.id}`}
                  label={task.title}
                  hideLabel
                  defaultChecked={task.done}
                  className={styles.taskCheck}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className={styles.row2}>
        <section className={styles.card} aria-labelledby="chart-title">
          <h2 id="chart-title" className="h3">
            Динамика среднего балла
          </h2>
          <div className={styles.chartBox}>
            <div className={styles.legend}>
              <span className={cn(styles.legendItem, "caption")}>
                <span className={cn(styles.legendSwatch, styles.legendCurrent)} aria-hidden />
                Текущий месяц
              </span>
              <span className={cn(styles.legendItem, "caption")}>
                <span className={cn(styles.legendSwatch, styles.legendPast)} aria-hidden />
                Прошлый месяц
              </span>
            </div>

            <div
              className={styles.chart}
              role="img"
              aria-label="Динамика среднего балла: сентябрь 4.25, октябрь 4, ноябрь 4.5, декабрь 4.5"
            >
              {GRID_LINES.map((top) => (
                <span key={top} className={styles.gridline} style={{ top: `${top}%` }} />
              ))}
              {Y_LABELS.map((value, index) => (
                <span
                  key={value}
                  className={cn(styles.yLabel, "small")}
                  style={{ top: `${index * 25}%` }}
                >
                  {value}
                </span>
              ))}
              <div className={styles.bars}>
                {statisticsData.chart.map((point) => (
                  <span key={point.label} className={styles.barWrap}>
                    <span className={cn(styles.barValue, "small")}>{point.value}</span>
                    <span
                      className={cn(styles.bar, point.current && styles.barCurrent)}
                      style={{ height: `${((point.value - 1) / 4) * 100}%` }}
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.xAxis}>
              {statisticsData.chart.map((point) => (
                <span key={point.label} className={cn(styles.xLabel, "small")}>
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.average} aria-label="Средний балл">
          <span className={styles.averageValue}>{statisticsData.average}</span>
          <span className={cn(styles.averageLabel, "body")}>Средний балл</span>
        </section>
      </div>

      {statisticsData.urgent.map((task) => (
        <TaskDrawer key={task.id} task={task} toggleId={`drawer-${task.id}`} />
      ))}
    </AppShell>
  );
}
