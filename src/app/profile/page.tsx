import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell/app-shell";
import { ProfileFormModal } from "@/components/profile/profile-form-modal/profile-form-modal";
import { journalData } from "@/mocks/journal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Профиль",
};

const profile = journalData.profile;
const [lastName, firstName] = profile.fullName.split(" ");
const initials = `${firstName[0]}${lastName[0]}`;
const EDIT_TOGGLE = "profile-edit-toggle";

export default function ProfilePage() {
  return (
    <AppShell active="profile" initials={initials}>
      <div className={styles.page}>
        <section className={styles.card} aria-labelledby="profile-name">
          <span className={styles.avatar} aria-hidden>
            {initials}
          </span>
          <h1 id="profile-name" className={styles.name}>
            {firstName} {lastName}
          </h1>
          <p className={styles.meta}>
            {profile.className} класс {profile.school}
          </p>

          <dl className={styles.info}>
            <div className={styles.field}>
              <dt className={styles.label}>Классный руководитель</dt>
              <dd className={styles.value}>{profile.homeroomTeacher}</dd>
            </div>
            <div className={styles.field}>
              <dt className={styles.label}>Электронная почта</dt>
              <dd className={styles.value}>{profile.email}</dd>
            </div>
            <div className={styles.field}>
              <dt className={styles.label}>Телефон родителя</dt>
              <dd className={styles.value}>{profile.parentPhone}</dd>
            </div>
          </dl>

          <label htmlFor={EDIT_TOGGLE} className={styles.edit}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4Z" />
              <path d="M13.5 6.5l4 4" />
            </svg>
            Редактировать профиль
          </label>
        </section>

        <ProfileFormModal toggleId={EDIT_TOGGLE} profile={profile} />
      </div>
    </AppShell>
  );
}
