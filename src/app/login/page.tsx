import type { Metadata } from "next";
import { Button } from "@/components/ui/button/button";
import { Checkbox } from "@/components/ui/checkbox/checkbox";
import { TextField } from "@/components/ui/text-field/text-field";
import { LogoTile } from "@/components/icons/logo-tile";
import { cn } from "@/lib/cn";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Вход",
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.card} aria-labelledby="login-title">
          <div className={styles.brand}>
            <LogoTile size={36} />
            <span className={cn(styles.wordmark, "h3")}>ИМИ</span>
          </div>

          <h1 id="login-title" className={cn(styles.title, "h2")}>
            С возвращением!
          </h1>
          <p className={cn(styles.subtitle, "caption")}>
            Войди, чтобы управлять ИМИ — оценками, задачами и расписанием.
          </p>

          {/* logic: submit формы — авторизация, зона второго разработчика */}
          <form className={styles.form}>
            <TextField
              id="login"
              name="login"
              label="Логин"
              placeholder="Логин"
              hideLabel
              autoComplete="username"
              required
              icon={
                <svg {...iconProps}>
                  <circle cx="12" cy="8" r="3.5" />
                  <path d="M5 19c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
                </svg>
              }
            />
            <TextField
              id="password"
              name="password"
              label="Пароль"
              placeholder="Пароль"
              hideLabel
              type="password"
              autoComplete="current-password"
              required
              icon={
                <svg {...iconProps}>
                  <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
                  <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
                </svg>
              }
            />

            <div className={styles.row}>
              <Checkbox id="remember" name="remember" label="Запомнить меня" />
              {/* logic: переход к восстановлению пароля */}
              <a className={cn(styles.forgot, "caption")} href="#">
                Забыли пароль?
              </a>
            </div>

            <Button type="submit" size="lg" className={styles.submit}>
              Войти
              <span className={styles.arrow} aria-hidden>
                →
              </span>
            </Button>

            <div className={cn(styles.divider, "caption")} aria-hidden>
              или
            </div>

            {/* logic: вход демо-учеником без пароля */}
            <Button variant="secondary" size="md" className={styles.demo}>
              <span className={styles.demoIcon} aria-hidden>
                <svg {...iconProps}>
                  <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z" />
                  <path d="M6.5 11.5v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-4" />
                  <path d="M21.5 9.5v5" />
                </svg>
              </span>
              Войти как демо ученик
            </Button>
          </form>
        </section>
      </main>

      <footer className={cn(styles.footer, "small")}>© 2026 ИМИ. Веб-студия ИМИ.</footer>
    </div>
  );
}
