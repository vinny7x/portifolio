import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import type { ComponentType } from "react";
import { FaDiscord, FaGithub, FaLinkedinIn } from "react-icons/fa";

import { cn } from "@/lib/utils";

type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@vinny7x",
    href: "https://github.com/vinny7x",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    handle: "in/vinicios-mendes",
    href: "https://www.linkedin.com/in/vinicios-mendes/",
    icon: FaLinkedinIn,
  },
  {
    label: "Discord",
    handle: "vinny7x",
    href: "https://discord.com/users/864842051882450974",
    icon: FaDiscord,
  },
  {
    label: "E-mail",
    handle: "contato.viniciosmendes@gmail.com",
    href: "mailto:contato.viniciosmendes@gmail.com",
    icon: MailIcon,
  },
];

export type ContactSectionProps = {
  id?: string;
  className?: string;
};

export function ContactSection({
  id = "contact",
  className,
}: ContactSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 border-t border-border px-6 py-20 sm:px-8 sm:py-24",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-5xl">
        <p
          className={cn(
            "flex items-center gap-3 font-mono text-[11px] font-medium",
            "tracking-[0.18em] text-muted-foreground uppercase",
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-primary" />
          Contato
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2
              className={cn(
                "max-w-md font-heading text-3xl leading-tight font-semibold",
                "tracking-tight text-balance sm:text-4xl",
              )}
            >
              Vamos conversar.
            </h2>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Estou sempre aberto a trocar ideias sobre projetos, tecnologia e
              aprendizado. Se quiser falar comigo, é só me chamar em um dos
              canais.
            </p>
          </div>

          <ul className="border-t border-border">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              const isExternal = link.href.startsWith("http");

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={cn(
                      "group flex items-center justify-between gap-4 border-b border-border py-4",
                      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-3.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-md",
                          "border border-border bg-elevated/60 text-muted-foreground",
                          "transition-colors duration-200",
                          "group-hover:border-primary/40 group-hover:text-primary",
                        )}
                      >
                        <Icon className="size-4" />
                      </span>

                      <span className="flex min-w-0 flex-col">
                        <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                          {link.label}
                        </span>

                        <span className="mt-0.5 truncate text-sm font-medium tracking-tight">
                          {link.handle}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground",
                        "transition-transform duration-200",
                        "group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                        "group-hover:text-foreground",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
