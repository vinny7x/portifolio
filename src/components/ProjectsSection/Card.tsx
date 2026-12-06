import type { CSSProperties } from "react";

import { techColors } from "@/data/tech-colors";
import { techIcons } from "@/data/tech-icons";
import { cn } from "@/lib/utils";
import { Project } from "@/types/project";
import { ExternalLink, StarIcon } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

const cardLink = cn(
    "inline-flex items-center gap-2 rounded-sm text-xs font-medium",
    "text-muted-foreground transition-colors duration-200 hover:text-foreground",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
);

function Card({ project }: { project: Project; }) {
    return (
        <article
            className={cn(
                "group flex h-full flex-col overflow-hidden rounded-lg border border-border",
                "bg-card transition-colors duration-300",
                "hover:border-primary/40 focus-within:border-primary/40",
            )}
        >
            <div className="relative aspect-3/2 w-full overflow-hidden border-b border-border bg-elevated">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    preload={project.featured}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg leading-snug font-semibold tracking-tight">
                        {project.title}
                    </h3>

                    {project.featured && (
                        <span
                            className={cn(
                                "mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full",
                                "border border-primary/25 bg-primary/10 px-2 py-0.5",
                                "font-mono text-[10px] font-medium tracking-wider text-primary uppercase",
                            )}
                        >
                            <StarIcon aria-hidden="true" className="size-3" />
                            Destaque
                        </span>
                    )}
                </div>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => {
                        const Icon = techIcons[tech as keyof typeof techIcons];
                        const color = techColors[tech];

                        return (
                            <li
                                key={tech.toString()}
                                style={
                                    color
                                        ? ({
                                            "--tech-color": color.light,
                                            "--tech-color-dark": color.dark,
                                        } as CSSProperties)
                                        : undefined
                                }
                                className={cn(
                                    "inline-flex items-center gap-1.5 rounded-md border border-border",
                                    "bg-elevated/60 px-2 py-1 text-[11px] text-muted-foreground",
                                    "transition-colors duration-200",
                                    "hover:border-(--tech-color) hover:[&>svg]:text-(--tech-color)",
                                    "dark:hover:border-(--tech-color-dark) dark:hover:[&>svg]:text-(--tech-color-dark)",
                                )}
                            >
                                {Icon && (
                                    <Icon
                                        aria-hidden="true"
                                        className="size-3.5 text-foreground/70"
                                    />
                                )}
                                {tech}
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-5 flex items-center gap-5 border-t border-border pt-4">
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cardLink}
                            aria-label={`Código de ${project.title} no GitHub`}
                        >
                            <FaGithub size={15} />
                            Código
                        </a>
                    )}

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cardLink}
                            aria-label={`Ver demonstração de ${project.title}`}
                        >
                            <ExternalLink size={15} />
                            Demonstração
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default Card;
