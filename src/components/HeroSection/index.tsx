import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type HeroSectionImage = {
  src: string | StaticImageData;
  alt: string;
  preload?: boolean;
};

export type HeroEducation = {
  icon?: ReactNode;
  title: string;
  institution?: string;
};

export type HeroSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  description: string;
  education?: HeroEducation[];
  image?: HeroSectionImage;
  actions?: ReactNode;
  className?: string;
};

export function HeroSection({
  id,
  eyebrow,
  title,
  highlight,
  description,
  education,
  image,
  actions,
  className,
}: HeroSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 px-6 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto grid w-full max-w-5xl gap-12",
          image && "lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-16",
        )}
      >
        <div>
          {eyebrow && (
            <p
              className={cn(
                "flex items-center gap-3 font-mono text-[11px] font-medium",
                "tracking-[0.18em] text-muted-foreground uppercase",
              )}
            >
              <span aria-hidden="true" className="h-px w-6 bg-primary" />
              {eyebrow}
            </p>
          )}

          <h1
            className={cn(
              "mt-6 max-w-2xl font-heading text-[2.5rem] leading-[1.08]",
              "font-semibold tracking-tight text-balance",
              "sm:text-5xl lg:text-[3.5rem]",
            )}
          >
            {title}{" "}
            {highlight && <span className="text-primary">{highlight}</span>}
          </h1>

          <p
            className={cn(
              "mt-6 max-w-xl text-base leading-relaxed text-pretty",
              "text-muted-foreground sm:text-[17px]",
            )}
          >
            {description}
          </p>

          {education && education.length > 0 && (
            <dl className="mt-10 max-w-lg border-t border-border">
              {education.map((item) => (
                <div
                  key={`${item.title}-${item.institution ?? ""}`}
                  className={cn(
                    "group flex flex-col gap-0.5 border-b border-border py-3.5",
                    "sm:flex-row sm:items-baseline sm:justify-between sm:gap-6",
                  )}
                >
                  <dt className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                    {item.icon && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "text-muted-foreground transition-colors duration-200",
                          "[&>svg]:size-4 group-hover:[&>svg]:text-primary",
                        )}
                      >
                        {item.icon}
                      </span>
                    )}
                    {item.title}
                  </dt>

                  {item.institution && (
                    <dd
                      className={cn(
                        "pl-6.5 text-sm text-muted-foreground sm:pl-0 sm:text-right",
                        "group-hover:text-primary transition-colors duration-200",
                      )}
                    >
                      {item.institution}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          )}

          {actions && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {actions}
            </div>
          )}
        </div>

        {image && (
          <div className="w-44 sm:w-48 lg:w-full lg:justify-self-end">
            <div
              className={cn(
                "group relative aspect-square overflow-hidden rounded-lg",
                "border border-border bg-elevated",
                "transition-colors duration-300 hover:border-primary/40",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload={image.preload}
                sizes="(max-width: 640px) 176px, (max-width: 1024px) 192px, 256px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;
