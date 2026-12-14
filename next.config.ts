import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт: сборка даёт обычные HTML/CSS/JS в папке out/,
  // приложение работает в браузере без сервера (требование ТЗ).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;