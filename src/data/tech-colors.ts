export type TechColor = {
  light: string;
  dark: string;
};

export const techColors: Partial<Record<string, TechColor>> = {
  HTML5: { light: "#E34F26", dark: "#E34F26" },
  CSS3: { light: "#1572B6", dark: "#4DA3E0" },
  JavaScript: { light: "#B8860B", dark: "#F7DF1E" },
  TypeScript: { light: "#3178C6", dark: "#4C8FE0" },
  React: { light: "#0891B2", dark: "#61DAFB" },
  ReactJs: { light: "#0891B2", dark: "#61DAFB" },
  "Next.js": { light: "#111722", dark: "#E8EDF4" },
  Vite: { light: "#646CFF", dark: "#8B93FF" },
  "Tailwind CSS": { light: "#06B6D4", dark: "#22D3EE" },
  "Node.js": { light: "#5FA04E", dark: "#7CC46A" },
  "Express.js": { light: "#111722", dark: "#E8EDF4" },
  Java: { light: "#E76F00", dark: "#F89820" },
  "Spring Boot": { light: "#6DB33F", dark: "#8BD65C" },
  Prisma: { light: "#2D3748", dark: "#94A3B8" },
  "Drizzle ORM": { light: "#4D7C0F", dark: "#C5F74F" },
  PostgreSQL: { light: "#4169E1", dark: "#7A9BFF" },
  SQLite: { light: "#003B57", dark: "#5BB8DE" },
  MongoDB: { light: "#47A248", dark: "#6CC96D" },
  Git: { light: "#F05032", dark: "#FF7A5C" },
  Docker: { light: "#2496ED", dark: "#5AB4FF" },
  Linux: { light: "#B8860B", dark: "#FCC624" },
  Nginx: { light: "#009639", dark: "#3FC46B" },
};
