import { Button } from "@/components/ui/button/button";
import { TextField } from "@/components/ui/text-field/text-field";
import type { StudentProfile } from "@/types/journal";
import styles from "./profile-form-modal.module.css";

type ProfileFormModalProps = {
  toggleId: string;
  profile: StudentProfile;
};

export function ProfileFormModal({ toggleId, profile }: ProfileFormModalProps) {
  return (
    <>
      {/* Открытие/закрытие без JS: чекбокс + label.
          logic: позже заменяется на состояние и обработку Escape вторым разработчиком */}
      <input type="checkbox" id={toggleId} className={styles.toggle} />
      <div className={styles.modal}>
        <label htmlFor={toggleId} className={styles.scrim} aria-hidden />
        <section
          className={styles.card}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${toggleId}-heading`}
        >
          <header className={styles.head}>
            <h2 id={`${toggleId}-heading`} className="h3">
              Редактировать профиль
            </h2>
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

          {/* logic: submit — сохранение профиля и запись в localStorage */}
          <form className={styles.form}>
            <TextField
              id={`${toggleId}-name`}
              name="fullName"
              label="ФИО"
              placeholder="Иванов Иван Иванович"
              autoComplete="name"
              required
              defaultValue={profile.fullName}
            />
            <div className={styles.row}>
              <TextField
                id={`${toggleId}-class`}
                name="className"
                label="Класс"
                required
                defaultValue={profile.className}
              />
              <TextField
                id={`${toggleId}-school`}
                name="school"
                label="Школа"
                defaultValue={profile.school}
              />
            </div>
            <TextField
              id={`${toggleId}-teacher`}
              name="homeroomTeacher"
              label="Классный руководитель"
              defaultValue={profile.homeroomTeacher}
            />
            <TextField
              id={`${toggleId}-email`}
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              defaultValue={profile.email}
            />
            <TextField
              id={`${toggleId}-phone`}
              name="parentPhone"
              label="Телефон родителя"
              type="tel"
              defaultValue={profile.parentPhone}
            />

            <div className={styles.actions}>
              <label htmlFor={toggleId} className={styles.cancel}>
                Отмена
              </label>
              <Button type="submit" variant="primary" size="lg" className={styles.full}>
                Сохранить
              </Button>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
