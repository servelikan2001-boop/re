import { Button } from "@/components/ui/button/button";
import { SelectField } from "@/components/ui/select-field/select-field";
import { TextField } from "@/components/ui/text-field/text-field";
import { TextareaField } from "@/components/ui/textarea-field/textarea-field";
import { HOMEWORK_SUBJECTS } from "@/mocks/homework";
import type { UrgentTask } from "@/types/statistics";
import styles from "./homework-form-modal.module.css";

type HomeworkFormModalProps = {
  toggleId: string;
  mode: "create" | "edit";
  task?: UrgentTask;
};

export function HomeworkFormModal({ toggleId, mode, task }: HomeworkFormModalProps) {
  const isEdit = mode === "edit";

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
              {isEdit ? "Изменить задание" : "Новое задание"}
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

          {/* logic: submit — создание или сохранение задания и запись в localStorage */}
          <form className={styles.form}>
            <TextField
              id={`${toggleId}-title`}
              name="title"
              label="Название задания"
              placeholder="Решить №1-5, стр. 67"
              required
              defaultValue={task?.title}
            />

            <div className={styles.row}>
              <SelectField
                id={`${toggleId}-subject`}
                name="subject"
                label="Предмет"
                options={HOMEWORK_SUBJECTS}
                placeholder="Выберите предмет"
                required
                defaultValue={task?.subject ?? ""}
              />
              <TextField
                id={`${toggleId}-due`}
                name="due"
                label="Срок сдачи"
                type="date"
                required
                defaultValue={task?.dueISO}
              />
            </div>

            <TextField
              id={`${toggleId}-teacher`}
              name="teacher"
              label="Учитель и кабинет"
              placeholder="Иванов С.П, 412 кабинет"
              defaultValue={task?.teacher}
            />

            <TextareaField
              id={`${toggleId}-description`}
              name="description"
              label="Описание"
              placeholder="Что нужно сделать и как оформить"
              defaultValue={task?.description}
            />

            <p className={styles.hint}>Поля со звёздочкой обязательны.</p>

            <div className={styles.actions}>
              <Button type="submit" variant="primary" size="lg" className={styles.actionFull}>
                {isEdit ? "Сохранить изменения" : "Добавить задание"}
              </Button>
              <label htmlFor={toggleId} className={styles.cancel}>
                Отмена
              </label>
            </div>
          </form>
        </section>
      </div>
    </>
  );
}
