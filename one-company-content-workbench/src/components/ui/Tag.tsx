import type { ReactNode } from "react";

type TagTone = "sage" | "oat" | "paper";

type TagProps = {
  children: ReactNode;
  tone?: TagTone;
};

const toneClasses: Record<TagTone, string> = {
  sage: "border-sage bg-sage/70 text-forest",
  oat: "border-archive-line bg-oat text-muted",
  paper: "border-archive-line bg-paper text-ink",
};

export function Tag({ children, tone = "sage" }: TagProps) {
  return (
    <span className={["inline-flex items-center rounded-full border px-3 py-1 text-[12px] font-medium", toneClasses[tone]].join(" ")}>
      {children}
    </span>
  );
}
