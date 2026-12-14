import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell/app-shell";
import { cn } from "@/lib/cn";
import { journalData } from "@/mocks/journal";
import { scheduleData } from "@/mocks/schedule";
import type { ScheduleSubject, ScheduleSubjectKey } from "@/types/schedule";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Расписание",
};

const [lastName, firstName] = journalData.profile.fullName.split(" ");
const initials = `${lastName[0]}${firstName[0]}`;

const { subjects, slots, weeks, defaultWeek } = scheduleData;
const WEEK_COUNT = weeks.length;
const DAYS = weeks[0].days;
const DAY_COUNT = DAYS.length;

const SUBJECT_BY_KEY = Object.fromEntries(
  subjects.map((subject) => [subject.key, subject]),
) as Record<ScheduleSubjectKey, ScheduleSubject>;

function ChevronLeft() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14.5 6l-6 6 6 6" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9.5 6l6 6-6 6" />
    </svg>
  );
}

export default function SchedulePage() {
  return (
    <AppShell active="schedule" initials={initials}>
      <div className={styles.page}>
        <div className={styles.toolbar}>
          <div className={styles.modes} role="radiogroup" aria-label="Период расписания">
            <label className={styles.mode}>
              <input type="radio" name="sch-mode" id="sch-mode-day" className={styles.radio} />
              <span className={styles.modePill}>День</span>
            </label>
            <label className={styles.mode}>
              <input
                type="radio"
                name="sch-mode"
                id="sch-mode-week"
                className={styles.radio}
                defaultChecked
              />
              <span className={styles.modePill}>Неделя</span>
            </label>
          </div>

          {/* logic: переключение периода — состояние отдаётся вторым разработчиком */}
          <div className={styles.period} role="group" aria-label="Выбор недели и дня">
            {weeks.map((week, index) => (
              <input
                key={week.id}
                type="radio"
                name="sch-week"
                id={`sch-week-${index}`}
                className={styles.radio}
                defaultChecked={index === defaultWeek}
                aria-label={week.label}
              />
            ))}
            {DAYS.map((day, index) => (
              <input
                key={day.short}
                type="radio"
                name="sch-day"
                id={`sch-day-${index}`}
                className={styles.radio}
                defaultChecked={index === 0}
                aria-label={day.full}
              />
            ))}

            {weeks.map((week, index) => (
              <span
                key={week.id}
                className={cn(styles.periodWeek, index === defaultWeek && styles.periodDefault)}
                data-week={index}
              >
                <label
                  className={styles.step}
                  htmlFor={`sch-week-${(index + WEEK_COUNT - 1) % WEEK_COUNT}`}
                  aria-label="Предыдущая неделя"
                >
                  <ChevronLeft />
                </label>
                <span className={styles.periodText}>{week.label}</span>
                <label
                  className={styles.step}
                  htmlFor={`sch-week-${(index + 1) % WEEK_COUNT}`}
                  aria-label="Следующая неделя"
                >
                  <ChevronRight />
                </label>
              </span>
            ))}

            {DAYS.map((day, dayIndex) => (
              <span key={day.short} className={styles.periodDay} data-day={dayIndex}>
                <label
                  className={styles.step}
                  htmlFor={`sch-day-${(dayIndex + DAY_COUNT - 1) % DAY_COUNT}`}
                  aria-label="Предыдущий день"
                >
                  <ChevronLeft />
                </label>
                <span className={styles.periodText}>
                  {day.short} -{" "}
                  {weeks.map((week, weekIndex) => (
                    <span key={week.id} className={styles.datePart} data-week={weekIndex}>
                      {week.days[dayIndex].date}
                    </span>
                  ))}
                </span>
                <label
                  className={styles.step}
                  htmlFor={`sch-day-${(dayIndex + 1) % DAY_COUNT}`}
                  aria-label="Следующий день"
                >
                  <ChevronRight />
                </label>
              </span>
            ))}
          </div>

          <details className={styles.dropdown}>
            <summary className={styles.chip}>
              Предметы
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />
              </svg>
            </summary>
            <div className={styles.dropPanel}>
              <label className={styles.option}>
                <input
                  type="radio"
                  name="sch-subject"
                  id="sch-subject-all"
                  className={styles.radio}
                  defaultChecked
                />
                <span className={styles.optionBody}>
                  <span className={styles.swatchAll} aria-hidden />
                  Все предметы
                </span>
              </label>
              {subjects.map((subject) => (
                <label key={subject.key} className={styles.option}>
                  <input
                    type="radio"
                    name="sch-subject"
                    id={`sch-subject-${subject.key}`}
                    className={styles.radio}
                  />
                  <span className={styles.optionBody}>
                    <span className={cn(styles.swatch, styles[subject.key])} aria-hidden />
                    {subject.name}
                  </span>
                </label>
              ))}
            </div>
          </details>
        </div>

        <div className={styles.table}>
          <div className={styles.times} aria-hidden>
            <span className={styles.timesHead} />
            {slots.map((slot) => (
              <div key={slot.index} className={styles.time}>
                <span>{slot.start}</span>
                <span>{slot.end}</span>
              </div>
            ))}
          </div>

          <div
            className={styles.scroll}
            role="region"
            aria-label="Таблица расписания, прокручивается по горизонтали"
            tabIndex={0}
          >
            {weeks.map((week, weekIndex) => (
              <div
                key={week.id}
                className={cn(styles.track, weekIndex === defaultWeek && styles.trackDefault)}
                data-week={weekIndex}
              >
                <div className={styles.head}>
                  {week.days.map((day, dayIndex) => (
                    <div
                      key={day.short}
                      className={cn(styles.headCell, styles.col)}
                      data-day={dayIndex}
                    >
                      {day.short} - {day.date}
                    </div>
                  ))}
                </div>

                <div className={styles.body}>
                  {slots.map((slot, slotIndex) => (
                    <div key={slot.index} className={styles.row}>
                      {week.days.map((day, dayIndex) => {
                        const key = week.grid[slotIndex][dayIndex];
                        const subject = key ? SUBJECT_BY_KEY[key] : null;

                        return (
                          <div
                            key={day.short}
                            className={cn(styles.cell, styles.col, key && styles[key])}
                            data-day={dayIndex}
                            data-subject={key ?? undefined}
                          >
                            <span className="sr-only">
                              {day.full}, {slot.start}–{slot.end}:{" "}
                            </span>
                            {subject ? (
                              <>
                                <span className={styles.subject}>{subject.name}</span>
                                <span className={styles.room}>{subject.room}</span>
                              </>
                            ) : (
                              <span className="sr-only">нет урока</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
