import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "border-forest bg-forest text-white shadow-[0_14px_28px_rgba(79,111,84,0.18)] hover:bg-[#446348] hover:shadow-[0_18px_34px_rgba(79,111,84,0.22)]",
  secondary: "border-archive-line bg-paper text-ink shadow-[0_10px_24px_rgba(88,75,55,0.055)] hover:bg-white hover:shadow-paper",
  ghost: "border-transparent bg-transparent text-muted hover:bg-paper hover:text-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-[13px]",
  md: "h-11 px-4 text-[14px]",
};

export function Button({
  children,
  className = "",
  icon,
  onClick,
  size = "md",
  type = "button",
  variant = "secondary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-medium transition duration-200 hover:-translate-y-0.5",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
      type={type}
      onClick={(event) => {
        console.log("button.click", children);
        onClick?.(event);
      }}
      {...props}
    >
      {icon ? <span className="grid h-4 w-4 place-items-center">{icon}</span> : null}
      <span>{children}</span>
    </button>
  );
}
