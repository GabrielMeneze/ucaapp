import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type BaseButtonProps = {
  children: ReactNode;
  href?: string;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

function createButtonClasses(variant: "primary" | "secondary" | "outline") {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60";

  const variants: Record<typeof variant, string> = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "bg-slate-900 text-slate-50 hover:bg-slate-800 shadow-sm",
    outline:
      "border border-slate-300 bg-white text-slate-900 hover:border-blue-400 hover:bg-blue-50/60",
  };

  return `${base} ${variants[variant]}`;
}

function ButtonWrapper({
  href,
  className,
  children,
  ...rest
}: BaseButtonProps & { variant: "primary" | "secondary" | "outline" }) {
  const classes = `${createButtonClasses(rest.variant)} ${className ?? ""}`;

  if (href) {
    return (
      <Link href={href} className={classes} aria-disabled={rest.disabled}>
        {children}
      </Link>
    );
  }

  // eslint-disable-next-line react/button-has-type
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

export function PrimaryButton(props: BaseButtonProps) {
  return <ButtonWrapper {...props} variant="primary" />;
}

export function SecondaryButton(props: BaseButtonProps) {
  return <ButtonWrapper {...props} variant="secondary" />;
}

export function OutlineButton(props: BaseButtonProps) {
  return <ButtonWrapper {...props} variant="outline" />;
}

