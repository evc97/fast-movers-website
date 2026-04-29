import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section
      className="relative pt-36 pb-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.98 0.003 20) 0%, oklch(1 0 0) 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, oklch(0.42 0.15 20 / 0.08) 0%, transparent 55%), radial-gradient(circle at 80% 30%, oklch(0.42 0.15 20 / 0.06) 0%, transparent 55%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        {eyebrow && (
          <div className="badge-maroon mx-auto mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl tracking-tight text-satin text-glow leading-[0.95]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
