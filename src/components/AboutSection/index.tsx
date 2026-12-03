import { cn } from "@/lib/utils";

import { details } from "./details";

export type AboutSectionProps = {
  id?: string;
  className?: string;
};

export function AboutSection({
  id = "about",
  className,
}: AboutSectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20 border-t border-border px-6 py-20 sm:px-8 sm:py-24",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-5xl">
        <p className="flex items-center gap-3 font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-primary" />
          Sobre mim
        </p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
          {/* Apresentação */}
          <div>
            <h2 className="max-w-lg font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
              Gosto de criar coisas e entender como elas funcionam.
            </h2>

            <div className="mt-7 flex max-w-2xl flex-col gap-5 text-[15px] leading-[1.85] text-muted-foreground">
              <p>
                Sou o Vinny, estudante de Engenharia de Software e alguém que
                gosta de explorar o mundo da tecnologia. Meu interesse pela
                programação surgiu da curiosidade de criar coisas e descobrir
                o que existe por trás delas.
              </p>

              <p>
                Gosto de explorar diferentes partes do desenvolvimento, desde
                interfaces até APIs, bancos de dados e toda a lógica que faz
                uma aplicação funcionar. Atualmente, tenho me dedicado ao
                desenvolvimento Full Stack e colocado o que aprendo em prática
                nos meus projetos.
              </p>

              <p>
                Ainda tenho muito a aprender e é justamente isso que torna
                essa área interessante para mim. Gosto de experimentar,
                descobrir novas possibilidades e acompanhar minha própria
                evolução a cada projeto.
              </p>
            </div>
          </div>

          {/* Informações */}
          <aside className="h-fit border-t border-border lg:mt-2">
            {details.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="border-b border-border py-5 group"
              >
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                  <span aria-hidden="true" className="shrink-0 [&>svg]:size-3.5 group-hover:[&>svg]:text-primary transition-colors duration-200">
                    <Icon />
                  </span>
                  {label}
                </p>

                <p className="mt-2 text-sm font-medium tracking-tight">
                  {value}
                </p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
