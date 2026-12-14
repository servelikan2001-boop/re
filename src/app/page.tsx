import Link from "next/link";
import styles from "./page.module.css";

type ProjectPage = {
  href: string;
  title: string;
  description: string;
};

// Реестр реализованных страниц. Пополняется после разбора каждой страницы макета.
const projectPages: ProjectPage[] = [
  {
    href: "/login",
    title: "Окно авторизации",
    description: "Форма входа: логин, пароль, «Запомнить меня», вход как демо-ученик.",
  },
  {
    href: "/statistics",
    title: "Главная — Статистика",
    description: "Сегодня, срочные задания, динамика среднего балла и средний балл.",
  },
  {
    href: "/homework",
    title: "Домашние задания",
    description: "Поиск, фильтры по предмету и статусу, сортировка, карточки заданий.",
  },
  {
    href: "/schedule",
    title: "Расписание",
    description: "День и неделя, переключение дат, фильтр по предметам, скролл таблицы на мобилке.",
  },
  {
    href: "/grades",
    title: "Успеваемость",
    description: "Периоды, сводка, таблица предметов с оценками, средним баллом и динамикой.",
  },
  {
    href: "/profile",
    title: "Профиль",
    description: "Карточка ученика, контакты и модалка редактирования профиля.",
  },
];
const stack = [
  {
    name: "Next.js 16",
    detail:
      "App Router: одна папка в src/app — одна страница макета; сборка — статический экспорт в out/.",
  },
  {
    name: "TypeScript",
    detail: "Строгие модели данных: ученик, предметы, занятия, оценки, задания.",
  },
  {
    name: "CSS Modules",
    detail: "Стили изолированы на компонент; токены макета — в CSS-переменных globals.css.",
  },
  {
    name: "React 19",
    detail:
      "Только презентационные компоненты: данные и состояния через props, логику подключает второй разработчик.",
  },
];

const workflow = [
  {
    title: "Страница из Figma",
    detail: "Вы присылаете PDF страницы, названия шрифтов и экспортированные SVG-иконки.",
  },
  {
    title: "Точная реализация",
    detail:
      "Я возвращаю полные файлы: разметку и стили строго по макету; действия и данные — заглушки с точками подключения.",
  },
  {
    title: "Адаптив",
    detail:
      "Контроль по ТЗ: ширины 375 и 1280, текст читается, кнопки доступны, горизонтальной прокрутки нет.",
  },
  {
    title: "Проверка",
    detail: "Вы сверяете результат с макетом и присылаете замечания или следующий PDF.",
  },
];

const structure = `src/
├─ app/          маршруты (папка = страница макета)
├─ components/
│  ├─ ui/        кнопки, поля, бейджи, таблицы
│  ├─ layout/    шапка, меню, оболочка
│  └─ icons/     иконки-компоненты
├─ lib/          cn, ключ localStorage
├─ mocks/        данные одного ученика
└─ types/        модели предметной области`;

export default function Home() {
  return (
    <div className={styles.page}>
      <div aria-hidden className={styles.glow} />

      <main className={styles.container}>
        <header>
          <div className={styles.brandRow}>
            <span className={styles.logo}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z" />
                <path d="M8 3v18" />
                <path d="M12 8h5" />
                <path d="M12 12h5" />
              </svg>
            </span>
            <span className={styles.badge}>Стенд разработки</span>
          </div>

          <h1 className={styles.title}>Личный кабинет ученика</h1>
          <p className={styles.lead}>
            База проекта готова: маршрутизация, дизайн-токены, контракт данных по ТЗ. Наша зона —
            только вёрстка по макетам Figma: страницы собираются на статичных заглушках,
            бизнес-логику и localStorage подключает второй разработчик. Эта служебная страница будет
            заменена первой страницей макета.
          </p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Страницы проекта</h2>
          {projectPages.length > 0 ? (
            <ul className={styles.grid2}>
              {projectPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={styles.pageCard}>
                    <span className={styles.pageCardTitle}>{page.title}</span>
                    <span className={styles.pageCardText}>{page.description}</span>
                    <span className={styles.pageCardHref}>{page.href}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>Реализованных страниц пока нет</p>
              <p className={styles.emptyText}>
                Первая ссылка появится здесь после разбора первого PDF из Figma. Пришлите страницу
                макета — начнём с неё.
              </p>
            </div>
          )}
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Стек</h2>
          <div className={styles.grid2}>
            {stack.map((item) => (
              <div key={item.name} className={styles.card}>
                <p className={styles.cardName}>{item.name}</p>
                <p className={styles.cardDetail}>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Как идёт работа</h2>
          <ol className={styles.steps}>
            {workflow.map((step, index) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <p className={styles.stepTitle}>{step.title}</p>
                <p className={styles.stepText}>{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionLabel}>Структура</h2>
          <pre className={styles.structure}>{structure}</pre>
        </section>

        <footer className={styles.footer}>
          <div className={styles.commands}>
            <code className={styles.command}>npm run dev</code>
            <code className={styles.command}>npm run build</code>
            <code className={styles.command}>npm run lint</code>
          </div>
          <p className={styles.footnote}>
            Служебная страница разработки. Не является частью дизайна продукта.
          </p>
        </footer>
      </main>
    </div>
  );
}
