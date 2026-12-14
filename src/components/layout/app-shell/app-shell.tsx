import type { ReactNode } from "react";
import {
  IconBell,
  IconCalendar,
  IconClipboard,
  IconGrid,
  IconMenu,
  IconPie,
  IconUser,
  IconUserX,
} from "@/components/icons";
import { LogoTile } from "@/components/icons/logo-tile";
import { NotificationsModal } from "@/components/layout/notifications-modal/notifications-modal";
import { cn } from "@/lib/cn";
import styles from "./app-shell.module.css";

type NavKey = "statistics" | "homework" | "schedule" | "grades" | "profile" | "logout";

const NAV: { key: NavKey; label: string; href: string; Icon: () => ReactNode }[] = [
  { key: "statistics", label: "Статистика", href: "/statistics", Icon: IconPie },
  // logic: маршрут /homework появится со своей страницей
  { key: "homework", label: "Домашние задания", href: "/homework", Icon: IconClipboard },
  // logic: маршрут /schedule появится со своей страницей
  { key: "schedule", label: "Расписание", href: "/schedule", Icon: IconCalendar },
  // logic: маршрут /grades появится со своей страницей
  { key: "grades", label: "Успеваемость", href: "/grades", Icon: IconGrid },
  // logic: маршрут /profile появится со своей страницей
  { key: "profile", label: "Профиль", href: "/profile", Icon: IconUser },
  // logic: завершение сессии и переход на /login
  { key: "logout", label: "Выход", href: "/login", Icon: IconUserX },
];

function NavList({ active }: { active: NavKey }) {
  return (
    <ul className={styles.navList}>
      {NAV.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            className={cn(styles.navLink, key === active && styles.navLinkActive)}
            aria-current={key === active ? "page" : undefined}
          >
            <Icon />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

type AppShellProps = {
  active: NavKey;
  initials: string;
  children: ReactNode;
};

export function AppShell({ active, initials, children }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <LogoTile size={40} />
          <span className={cn(styles.wordmark, "h3")}>ИМИ</span>
        </div>
        <nav aria-label="Основная навигация">
          <NavList active={active} />
        </nav>
      </aside>

      <div className={styles.body}>
        <header className={styles.header}>
          <details className={styles.menu}>
            <summary className={styles.burger} aria-label="Открыть меню">
              <IconMenu />
            </summary>
            <div className={styles.menuPanel}>
              <nav aria-label="Основная навигация">
                <NavList active={active} />
              </nav>
            </div>
          </details>

          <div className={styles.headerBrand}>
            <LogoTile size={36} />
            <span className={cn(styles.wordmark, "h3")}>ИМИ</span>
          </div>

          <div className={styles.headerActions}>
            <label htmlFor="notifications-toggle" className={styles.bell} aria-label="Уведомления">
              <IconBell />
              <span className={styles.bellDot} aria-hidden />
            </label>
            {/* logic: переход в профиль (/profile) */}
            <a href="/profile" className={styles.avatar} aria-label="Профиль ученика">
              {initials}
            </a>
          </div>
        </header>

        <main className={styles.content}>{children}</main>

        <footer className={cn(styles.footer, "small")}>© 2026 ИМИ. Веб-студия ИМИ.</footer>

        <NotificationsModal />
      </div>
    </div>
  );
}
