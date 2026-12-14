import { cn } from "@/lib/cn";
import { notifications } from "@/mocks/notifications";
import styles from "./notifications-modal.module.css";

export function NotificationsModal() {
  return (
    <>
      {/* Открытие/закрытие без JS: чекбокс + label.
          logic: позже заменяется на состояние и обработку Escape вторым разработчиком */}
      <input type="checkbox" id="notifications-toggle" className={styles.toggle} />
      <div className={styles.modal}>
        <label htmlFor="notifications-toggle" className={styles.scrim} aria-hidden />
        <section
          className={styles.card}
          role="dialog"
          aria-modal="true"
          aria-labelledby="notifications-title"
        >
          <header className={styles.head}>
            <h2 id="notifications-title" className="h3">
              Уведомления
            </h2>
            <label htmlFor="notifications-toggle" className={styles.close} aria-label="Закрыть">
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

          <ul className={styles.list}>
            {notifications.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.itemIcon} aria-hidden>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                </span>
                <span>
                  <span className={cn(styles.itemTitle, "body")}>{item.title}</span>
                  <span className={cn(styles.itemDetail, "caption")}>{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>

          <a href="/homework" className={styles.openAll}>
            Открыть все задания
            <span className={styles.arrow} aria-hidden>
              →
            </span>
          </a>
        </section>
      </div>
    </>
  );
}
