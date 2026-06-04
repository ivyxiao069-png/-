import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
};

export function Card({ children, className = "", eyebrow, title, ...props }: CardProps) {
  return (
    <section
      className={[
        "relative overflow-hidden rounded-card border border-archive-line bg-paper/88 p-6 shadow-paper transition duration-200 hover:-translate-y-0.5 hover:shadow-lift",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,rgba(255,255,255,0.55),rgba(255,255,255,0)_42%)]",
        className,
      ].join(" ")}
      {...props}
    >
      <div className="relative">
        {eyebrow ? <div className="mb-2 text-[12px] font-semibold tracking-wide text-moss">{eyebrow}</div> : null}
        {title ? <h2 className="mb-5 text-[18px] font-semibold text-ink">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
