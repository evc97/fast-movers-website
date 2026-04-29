import { useEffect, useRef, type ReactNode } from "react";

export function ThudSection({
  children,
  className = "",
  as: Tag = "section",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "section" | "div" | "article";
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => el.classList.add("in-view"), delay);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref as never}
      className={`thud-settle ${className}`}
    >
      {children}
    </Tag>
  );
}
