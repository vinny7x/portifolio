import {
  SiDrizzle,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export const techIcons = {
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  PostgreSQL: SiPostgresql,
  React: SiReact,
  "Node.js": SiNodedotjs,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  SQLite: SiSqlite,
  "Drizzle ORM": SiDrizzle,
} as const;
