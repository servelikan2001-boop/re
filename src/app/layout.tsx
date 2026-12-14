import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Личный кабинет ученика",
    template: "%s — Личный кабинет ученика",
  },
  description: "Личный кабинет ученика ИМИ: расписание, домашние задания, успеваемость и профиль.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
