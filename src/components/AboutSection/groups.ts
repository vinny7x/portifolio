import { techIcons } from "@/data/tech-icons";

export type TechGroup = {
  label: string;
  items: (keyof typeof techIcons)[];
};

export const groups: TechGroup[] = [
  {
    label: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      "Prisma",
      "Drizzle ORM",
    ],
  },
  {
    label: "Banco de dados",
    items: ["PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    label: "Ferramentas",
    items: ["Git", "Docker", "Linux", "Nginx"],
  },
];
