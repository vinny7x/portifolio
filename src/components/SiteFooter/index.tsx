import { cn } from "@/lib/utils";

const currentYear = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-8 sm:px-8">
      <div
        className={cn(
          "mx-auto flex w-full max-w-5xl flex-col gap-2",
          "text-[13px] text-muted-foreground",
          "sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <p>&copy; {currentYear} Vinny7x. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default SiteFooter;