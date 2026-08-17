import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sage">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-semibold leading-tight text-stone-900 md:text-4xl",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-3.5 max-w-xl text-base leading-relaxed text-stone-600">
          {description}
        </p>
      )}
    </div>
  );
}
