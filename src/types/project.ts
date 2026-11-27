import { techIcons } from "@/data/tech-icons";

export type Project = {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: (Array<keyof typeof techIcons> | string)[];
    github?: string;
    demo?: string;
    featured?: boolean;
}