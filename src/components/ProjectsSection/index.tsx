'use client';
import { useState } from "react";
import projects from "@/data/projects.json";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Card from "./Card";

const navButton = cn(
    "flex h-10 w-10 items-center justify-center rounded-md border border-border",
    "text-muted-foreground transition-colors",
    "hover:border-primary/40 hover:bg-elevated hover:text-foreground",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "cursor-pointer disabled:pointer-events-none disabled:opacity-40",
);

function ProjectsSection() {
    const [swiper, setSwiper] = useState<SwiperType | null>(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const [fill, setFill] = useState(0); // 0 a 100
    const [swiperReady, setSwiperReady] = useState(false);
    const syncState = (s: SwiperType) => {
        setIsBeginning(s.isBeginning);
        setIsEnd(s.isEnd);

        // fração do total que está visível (ex.: 3 de 8 = 0.375)
        const visible = Math.min(s.slidesPerViewDynamic() / s.slides.length, 1);
        const progress = Math.min(Math.max(s.progress, 0), 1);

        setFill((visible + progress * (1 - visible)) * 100);
    };
    const projectsSorted = [
        ...projects.filter((p) => p.featured),
        ...projects.filter((p) => !p.featured),
    ];
    return (
        <section
            id="projects"
            className="scroll-mt-20 border-t border-border px-6 py-20 sm:px-8 sm:py-24"
        >
            <div className="mx-auto w-full max-w-5xl">
                <p
                    className={cn(
                        "flex items-center gap-3 font-mono text-[11px] font-medium",
                        "tracking-[0.18em] text-muted-foreground uppercase",
                    )}
                >
                    <span aria-hidden="true" className="h-px w-6 bg-primary" />
                    Projetos
                </p>

                <div className="mt-8">
                    <h2
                        className={cn(
                            "max-w-xl font-heading text-3xl leading-tight font-semibold",
                            "tracking-tight text-balance sm:text-4xl",
                        )}
                    >
                        Algumas coisas que tenho construído.
                    </h2>

                    <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                        Projetos pessoais e experimentos que desenvolvo para colocar
                        ideias em prática, explorar tecnologias e aprender coisas novas.
                    </p>
                </div>

                <Swiper
                    watchOverflow
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    onSwiper={(s) => {
                        setSwiper(s);
                        syncState(s);
                        setSwiperReady(true);
                    }}
                    onSlideChange={syncState}
                    onProgress={syncState}
                    onResize={syncState}
                    onBreakpoint={syncState}
                    className={cn(
                        "mt-10 w-full min-w-0 transition-opacity duration-150",
                        swiperReady ? "opacity-100" : "opacity-0",
                        "cursor-grab active:cursor-grabbing",
                    )}
                >
                    {projectsSorted.map((project) => (
                        <SwiperSlide key={project.id} className="h-auto min-w-0">
                            <Card project={project} />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="mt-8 flex items-center gap-6">
                    <div
                        role="progressbar"
                        aria-label="Progresso do carrossel de projetos"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(fill)}
                        className="h-0.5 flex-1 overflow-hidden rounded-full bg-border"
                    >
                        <div
                            className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out"
                            style={{ width: `${fill}%` }}
                        />
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => swiper?.slidePrev()}
                            disabled={isBeginning}
                            className={navButton}
                            aria-label="Projeto anterior"
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={() => swiper?.slideNext()}
                            disabled={isEnd}
                            className={navButton}
                            aria-label="Próximo projeto"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ProjectsSection;