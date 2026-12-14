import type { Metadata } from "next";
import { SubjectDrawer } from "@/components/grades/subject-drawer/subject-drawer";
import { AppShell } from "@/components/layout/app-shell/app-shell";
import { cn } from "@/lib/cn";
import { DEFAULT_PERIOD, gradesPeriods } from "@/mocks/grades";
import { journalData } from "@/mocks/journal";
import type { GradeTrend } from "@/types/grades";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Успеваемость",
};

const [lastName, firstName] = journalData.profile.fullName.split(" ");
const initials = `${lastName[0]}${firstName[0]}`;

const MAX_BADGES = 5;

function avgClass(value: number): string {
  if (value >= 4.5) return styles.avgHigh;
  if (value >= 4) return styles.avgMid;
  return styles.avgLow;
}

function formatScore(value: number): string {
  return value === 5 ? "5" : value.toFixed(1);
}

function Trend({ trend }: { trend: GradeTrend }) {
  if (trend === "flat") {
    return (
      <span className={styles.trendFlat} role="img" aria-label="Без изменений">
        —
      </span>
    );
  }

  const up = trend === "up";

  return (
    <span
      className={up ? styles.trendUp : styles.trendDown}
      role="img"
      aria-label={up ? "Средний балл вырос" : "Средний балл снизился"}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M12 19V5" />
        <path d={up ? "M6 11l6-6 6 6" : "M6 13l6 6 6-6"} />
      </svg>
    </span>
  );
}

export default function GradesPage() {
  return (
    <AppShell active="grades" initials={initials}>
      <div className={styles.page}>
        {gradesPeriods.map((period, index) => (
          <input
            key={period.id}
            type="radio"
            name="gr-period"
            id={`gr-period-${index}`}
            className={styles.radio}
            defaultChecked={index === DEFAULT_PERIOD}
            aria-label={period.label}
          />
        ))}

        <div className={styles.toolbar}>
          <span className={styles.periodLabel}>Период:</span>
          {/* logic: выбранный период отдаётся вторым разработчиком */}
          <details className={styles.dropdown}>
            <summary className={styles.chip}>
              {gradesPeriods.map((period, index) => (
                <span
                  key={period.id}
                  className={cn(
                    styles.chipText,
                    index === DEFAULT_PERIOD && styles.chipTextDefault,
                  )}
                  data-period={index}
                >
                  {period.label}
                </span>
              ))}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M6 9.5l6 6 6-6" />
              </svg>
            </summary>
            <div className={styles.dropPanel}>
              {gradesPeriods.map((period, index) => (
                <label key={period.id} className={styles.option}>
                  <input
                    type="radio"
                    name="gr-period"
                    id={`gr-period-${index}`}
                    className={styles.radio}
                    defaultChecked={index === DEFAULT_PERIOD}
                  />
                  <span>{period.label}</span>
                  <span className={styles.optionRange}>{period.range}</span>
                </label>
              ))}
            </div>
          </details>
        </div>

        {gradesPeriods.map((period, index) =>
          period.summary ? (
            <div
              key={period.id}
              className={cn(
                styles.summary,
                index === DEFAULT_PERIOD && styles.summaryDefault,
                index === DEFAULT_PERIOD && styles.default,
              )}
              data-period={index}
            >
              <div className={styles.card}>
                <span className={styles.cardTop}>
                  <span className={cn(styles.cardValue, styles.cardAverage)}>
                    {period.summary.average.toFixed(1)}
                  </span>
                  {period.summary.delta !== null && (
                    <span
                      className={cn(
                        styles.delta,
                        period.summary.delta >= 0 ? styles.deltaUp : styles.deltaDown,
                      )}
                    >
                      <span aria-hidden>{period.summary.delta >= 0 ? "↑" : "↓"}</span>
                      {period.summary.delta >= 0 ? "+" : ""}
                      {period.summary.delta.toFixed(1)}
                    </span>
                  )}
                </span>
                <span className={styles.cardCaption}>{period.summary.caption}</span>
              </div>

              <div className={styles.card}>
                <span className={styles.cardValue}>{period.summary.count}</span>
                <span className={styles.cardCaption}>оценок получено</span>
              </div>

              {period.summary.best && (
                <div className={cn(styles.card, styles.cardBest)}>
                  <span className={styles.bestName}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M12 4l2.5 5.2 5.5.8-4 3.9.9 5.6-4.9-2.7-4.9 2.7.9-5.6-4-3.9 5.5-.8L12 4Z" />
                    </svg>
                    {period.summary.best.subject}
                  </span>
                  <span className={styles.cardCaption}>
                    Лучший предмет {period.summary.best.average.toFixed(1)}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div key={period.id} className={styles.emptyState} data-period={index}>
              <h2 className={cn(styles.emptyTitle, "h3")}>{period.emptyTitle}</h2>
              <p className={cn(styles.emptyNote, "caption")}>{period.emptyNote}</p>
              <label htmlFor={`gr-period-${DEFAULT_PERIOD}`} className={styles.emptyAction}>
                Показать {gradesPeriods[DEFAULT_PERIOD].label.toLowerCase()}
                <span aria-hidden>→</span>
              </label>
            </div>
          ),
        )}

        <div
          className={styles.tableWrap}
          role="region"
          aria-label="Таблица успеваемости, прокручивается по горизонтали"
          tabIndex={0}
        >
          {gradesPeriods.map((period, index) =>
            period.rows.length > 0 ? (
              <div
                key={period.id}
                className={cn(
                  styles.track,
                  index === DEFAULT_PERIOD && styles.trackDefault,
                  index === DEFAULT_PERIOD && styles.default,
                )}
                data-period={index}
              >
                <div className={styles.head}>
                  <span className={cn(styles.headCell, styles.headSubject)}>Предмет</span>
                  <span className={styles.headCell}>Учитель</span>
                  <span className={styles.headCell}>Оценки</span>
                  <span className={styles.headCell}>Средний</span>
                  <span className={styles.headCell}>Динамика</span>
                </div>

                <div className={styles.body}>
                  {period.rows.map((row) => {
                    const shown = row.grades.slice(-MAX_BADGES);
                    const hidden = row.grades.length - shown.length;

                    return (
                      <label
                        key={row.key}
                        className={cn(styles.row, styles[row.key])}
                        htmlFor={`gr-${period.id}-${row.key}`}
                      >
                        <span className={cn(styles.cell, styles.subjectCell)}>{row.subject}</span>
                        <span className={cn(styles.cell, styles.teacherCell)}>{row.teacher}</span>
                        <span className={cn(styles.cell, styles.gradesCell)}>
                          {hidden > 0 && <span className={styles.more}>+{hidden}</span>}
                          {shown.map((grade, gradeIndex) => (
                            <span
                              key={`${grade.date}-${gradeIndex}`}
                              className={cn(styles.badge, styles[`g${grade.value}`])}
                            >
                              {grade.value}
                            </span>
                          ))}
                        </span>
                        <span className={cn(styles.cell, styles.avgCell, avgClass(row.average))}>
                          {formatScore(row.average)}
                        </span>
                        <span className={cn(styles.cell, styles.trendCell)}>
                          <Trend trend={row.trend} />
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ) : null,
          )}
        </div>

        {gradesPeriods.map((period) =>
          period.rows.map((row) => (
            <SubjectDrawer
              key={`${period.id}-${row.key}`}
              row={row}
              toggleId={`gr-${period.id}-${row.key}`}
              periodLabel={period.label}
              periodRange={period.range}
            />
          )),
        )}
      </div>
    </AppShell>
  );
}
