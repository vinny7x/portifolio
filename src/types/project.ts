import { techIcons } from "@/data/tech-icons";

export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: (keyof typeof techIcons | string)[];
    github?: string;
    demo?: string;
    featured?: boolean;
}
